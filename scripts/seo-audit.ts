/**
 * Scans src/ and public/ and exits non-zero on any violation. The punctuation
 * rule also covers scripts/ and next.config.ts. This file is skipped, since it
 * has to spell out what it looks for.
 * Pages are parsed with the TypeScript compiler, so comments and strings that
 * merely mention an <h1> or a metadata field do not affect the result.
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import ts from "typescript";
import { absoluteUrl, sitePages } from "../src/lib/site-config";

const ROOT = process.cwd();
const REQUIRED_FILES = [
  "public/llms.txt",
  "src/app/sitemap.ts",
  "src/app/robots.ts",
];
const REQUIRED_METADATA = ["title", "description", "alternates.canonical"];
const TEXT_FILE = /\.(tsx?|jsx?|mjs|cjs|css|mdx?|json|txt|svg|html)$/;

// The literal characters, plus escapes that render as one.
const EM_DASH = /\u2014|&mdash;|&#8212;|&#x2014;|\\u2014|\\u\{2014\}/gi;
const EN_DASH = /\u2013|&ndash;|&#8211;|&#x2013;|\\u2013|\\u\{2013\}/gi;

// A double hyphen used as a dash in prose: "word-{2}word" or "word -{2} word".
// CSS custom properties ("-{2}brand", "var(-{2}brand)") start after a space,
// quote, or bracket and run straight into a letter, so they pass.
const DOUBLE_HYPHEN = /(?<![\s(\[{"'`:,])-{2}|-{2}(?![a-zA-Z])/g;

const PUNCTUATION: [label: string, pattern: RegExp][] = [
  ["an em-dash", EM_DASH],
  ["an en-dash", EN_DASH],
  ["a double hyphen", DOUBLE_HYPHEN],
];

// The firm serves Park City, Utah, only, and offers accounting only. These
// terms may appear here and as legacy redirect sources in next.config.ts.
// Word boundaries on the "it" terms keep phrases like "audit support" legal.
const BANNED: [label: string, pattern: RegExp][] = [
  ["Texas", /texas/gi],
  ["Austin", /\baustin\b/gi],
  ["McKinney", /mckinney/gi],
  ["Frisco", /frisco/gi],
  ["Dallas", /dallas/gi],
  ["Collin County", /collin[\s_-]*county/gi],
  ["cybersecurity", /cyber[\s_-]*security/gi],
  ["Metra Networks", /metra[\s_-]*networks/gi],
  ["managed IT", /\bmanaged[\s_-]+it\b/gi],
  ["IT services", /\bit[\s_-]+services?\b/gi],
  ["IT support", /\bit[\s_-]+support\b/gi],
  ["networking", /\bnetworking\b/gi],
];

// Link text has to name its destination. These phrases are rejected anywhere
// inside a link, and as standalone copy such as a card cue or a label prop.
const LINK_TAGS = ["Link", "TextLink", "a"];
const GENERIC_PHRASES = /\b(click here|learn more|read more|view details|see more)\b/i;
const GENERIC_ALONE =
  /^(click here|learn more|read more|view details|see more|find out more|here|more)\s*[.:!]?$/i;

// Everything else stays a server component, to keep client JavaScript small.
const CLIENT_COMPONENTS = [
  "src/components/LeadForm.tsx",
  "src/components/MobileNav.tsx",
  "src/components/ServicesMenu.tsx",
  // The interactive 2026 Utah PTET and SALT cap calculator widget only. Its
  // page, educational copy, and benchmark tables stay server components.
  "src/components/UtahPtetCalculator.tsx",
  // The interactive 2026 Utah S-Corp tax savings calculator widget only.
  "src/components/UtahSCorpCalculator.tsx",
];

const errors: string[] = [];

function walk(dir: string): string[] {
  const absolute = path.join(ROOT, dir);
  if (!existsSync(absolute)) return [];
  return readdirSync(absolute, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) =>
      path
        .relative(ROOT, path.join(entry.parentPath, entry.name))
        .split(path.sep)
        .join("/"),
    )
    .sort();
}

const read = (file: string) => readFileSync(path.join(ROOT, file), "utf8");

const lineOf = (text: string, index: number) =>
  text.slice(0, index).split("\n").length;

function checkPunctuation(file: string) {
  const text = read(file);
  for (const [label, pattern] of PUNCTUATION) {
    for (const match of text.matchAll(pattern)) {
      errors.push(`${file}:${lineOf(text, match.index)} contains ${label}`);
    }
  }
}

function checkText(file: string) {
  const text = read(file);
  checkPunctuation(file);
  for (const [label, pattern] of BANNED) {
    for (const match of text.matchAll(pattern)) {
      errors.push(
        `${file}:${lineOf(text, match.index)} contains banned keyword "${label}"`,
      );
    }
  }
}

const squash = (text: string) => text.replace(/\s+/g, " ").trim();

/** All literal text rendered inside a node, including string expressions. */
function literalText(node: ts.Node): string {
  if (ts.isJsxText(node) || ts.isStringLiteralLike(node)) return node.text;
  if (ts.isJsxAttributes(node) || ts.isJsxOpeningElement(node)) return "";
  if (ts.isJsxClosingElement(node)) return "";
  const parts: string[] = [];
  ts.forEachChild(node, (child) => {
    parts.push(literalText(child));
  });
  return parts.join(" ");
}

function checkAnchorText(file: string) {
  const source = ts.createSourceFile(
    file,
    read(file),
    ts.ScriptTarget.Latest,
    true,
    file.endsWith("x") ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
  );
  const report = (node: ts.Node, text: string) => {
    const { line } = source.getLineAndCharacterOfPosition(node.getStart(source));
    errors.push(`${file}:${line + 1} has generic anchor text "${text}"`);
  };
  const visit = (node: ts.Node) => {
    if (
      ts.isJsxElement(node) &&
      LINK_TAGS.includes(node.openingElement.tagName.getText(source))
    ) {
      const text = squash(literalText(node));
      if (GENERIC_PHRASES.test(text) || GENERIC_ALONE.test(text)) {
        report(node, text);
        return;
      }
    }
    if (ts.isJsxText(node) || ts.isStringLiteralLike(node)) {
      const text = squash(node.text);
      if (GENERIC_ALONE.test(text)) report(node, text);
    }
    ts.forEachChild(node, visit);
  };
  visit(source);
}

function isExported(node: ts.Node): boolean {
  return (
    ts.canHaveModifiers(node) &&
    (ts.getModifiers(node) ?? []).some(
      (modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword,
    )
  );
}

/** The exported metadata object or generateMetadata function, if there is one. */
function findMetadataExport(source: ts.SourceFile): ts.Node | undefined {
  for (const statement of source.statements) {
    if (!isExported(statement)) continue;
    if (
      ts.isFunctionDeclaration(statement) &&
      statement.name?.text === "generateMetadata"
    ) {
      return statement;
    }
    if (ts.isVariableStatement(statement)) {
      const declaration = statement.declarationList.declarations.find((item) =>
        ["metadata", "generateMetadata"].includes(item.name.getText(source)),
      );
      if (declaration?.initializer) return declaration.initializer;
    }
  }
  return undefined;
}

function unwrap(node: ts.Expression): ts.Expression {
  return ts.isAsExpression(node) ||
    ts.isSatisfiesExpression(node) ||
    ts.isParenthesizedExpression(node)
    ? unwrap(node.expression)
    : node;
}

/** Dotted names of the fields this object literal sets to a non-empty value. */
function fieldsOf(object: ts.ObjectLiteralExpression): string[] {
  return object.properties.flatMap((property) => {
    if (ts.isShorthandPropertyAssignment(property)) return [property.name.text];
    if (!ts.isPropertyAssignment(property)) return [];
    const name = property.name.getText().replace(/["']/g, "");
    const value = unwrap(property.initializer);
    if (ts.isStringLiteralLike(value) && !value.text.trim()) return [];
    if (!ts.isObjectLiteralExpression(value)) return [name];
    return [name, ...fieldsOf(value).map((child) => `${name}.${child}`)];
  });
}

function checkPage(file: string) {
  const source = ts.createSourceFile(
    file,
    read(file),
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  );

  const metadata = findMetadataExport(source);
  if (!metadata) {
    errors.push(`${file} does not export metadata or generateMetadata`);
  } else {
    const root = ts.isExpression(metadata) ? unwrap(metadata) : metadata;
    const candidates: string[][] = [];
    const visit = (node: ts.Node) => {
      if (ts.isObjectLiteralExpression(node)) candidates.push(fieldsOf(node));
      // A metadata object is checked as is. A function is searched for the
      // object that best matches, since it may build others along the way.
      if (node !== root || !ts.isObjectLiteralExpression(node)) {
        ts.forEachChild(node, visit);
      }
    };
    visit(root);

    const missing = candidates
      .map((fields) => REQUIRED_METADATA.filter((key) => !fields.includes(key)))
      .sort((a, b) => a.length - b.length)[0] ?? REQUIRED_METADATA;
    if (missing.length > 0) {
      errors.push(`${file} metadata is missing: ${missing.join(", ")}`);
    }
  }

  // <PageHero> renders the page's one h1 (src/components/PageHero.tsx), so it
  // counts the same as a literal <h1>.
  const H1_TAGS = ["h1", "PageHero"];
  let h1Count = 0;
  const countH1 = (node: ts.Node) => {
    if (
      (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) &&
      H1_TAGS.includes(node.tagName.getText(source))
    ) {
      h1Count += 1;
    }
    ts.forEachChild(node, countH1);
  };
  countH1(source);
  if (h1Count !== 1) {
    errors.push(`${file} must have exactly one <h1>, found ${h1Count}`);
  }
}

const textFiles = [...walk("src"), ...walk("public")].filter((file) =>
  TEXT_FILE.test(file),
);
const tooling = [...walk("scripts"), "next.config.ts"].filter(
  (file) =>
    TEXT_FILE.test(file) &&
    file !== "scripts/seo-audit.ts" &&
    existsSync(path.join(ROOT, file)),
);
const pages = textFiles.filter((file) => /^src\/app\/(.+\/)?page\.tsx$/.test(file));

for (const file of REQUIRED_FILES) {
  if (!existsSync(path.join(ROOT, file))) errors.push(`${file} is missing`);
}
if (pages.length === 0) errors.push("src/app has no page.tsx files");
textFiles.forEach(checkText);
tooling.forEach(checkPunctuation);
pages.forEach(checkPage);
textFiles.filter((file) => /\.tsx?$/.test(file)).forEach(checkAnchorText);

// sitePages feeds the sitemap, llms.txt, and navigation, so it has to match
// the pages that exist exactly: no dead links and no unlisted pages.
const routes = pages.map(
  (file) => file.replace(/^src\/app/, "").replace(/\/page\.tsx$/, "") || "/",
);
const listed = sitePages.map((page) => page.href);
for (const href of listed) {
  if (!routes.includes(href)) errors.push(`site-config.ts links to ${href}, which has no page`);
}
for (const route of routes) {
  if (!listed.includes(route)) errors.push(`${route} is missing from sitePages in site-config.ts`);
}

const llms = existsSync(path.join(ROOT, "public/llms.txt"))
  ? read("public/llms.txt")
  : "";
for (const route of routes) {
  if (!llms.includes(`(${absoluteUrl(route)})`)) {
    errors.push(`public/llms.txt does not list ${route}. Run npm run generate:llms`);
  }
}

for (const file of textFiles.filter((name) => /\.tsx?$/.test(name))) {
  const text = read(file);
  // href="/x", href: "/x", and path: "/x", without any #fragment.
  for (const [, href] of text.matchAll(/\b(?:href=|href: |path: )"(\/[^"#]*)/g)) {
    if (!routes.includes(href)) errors.push(`${file} links to ${href}, which has no page`);
  }
  if (/^\s*["']use client["']/m.test(text) && !CLIENT_COMPONENTS.includes(file)) {
    errors.push(`${file} should not be a client component`);
  }
}

// Unfinished placeholders and the retired email address must not ship.
const FORBIDDEN_STRINGS = [["[", "INSERT"].join(""), ["hello", "solutionaccountants.com"].join("@")];
for (const file of [...textFiles.filter((name) => name.startsWith("src/")), "public/llms.txt"]) {
  if (!existsSync(path.join(ROOT, file))) continue;
  const text = read(file);
  for (const needle of FORBIDDEN_STRINGS) {
    let index = text.indexOf(needle);
    while (index !== -1) {
      errors.push(`${file}:${text.slice(0, index).split("\n").length} contains forbidden string "${needle}"`);
      index = text.indexOf(needle, index + needle.length);
    }
  }
}

if (errors.length > 0) {
  console.error(`SEO audit failed with ${errors.length} error(s):`);
  for (const error of errors) console.error(`  - ${error}`);
  process.exit(1);
}

console.log(
  `SEO audit passed: ${textFiles.length + tooling.length} files and ${pages.length} page(s) checked, 0 errors.`,
);
