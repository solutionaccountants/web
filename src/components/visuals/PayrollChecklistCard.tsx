import { CalendarIcon, CheckIcon } from "./icons";
import { CardFrame } from "./CardFrame";

type Status = "done" | "upcoming";

interface Task {
  task: string;
  status: Status;
}

interface Group {
  cadence: string;
  tasks: readonly Task[];
}

const GROUPS: readonly Group[] = [
  {
    cadence: "Every pay period",
    tasks: [
      { task: "Hours, pay rates, and tips confirmed", status: "done" },
      { task: "Payroll run and direct deposits sent", status: "done" },
      { task: "Federal and Utah withholding calculated", status: "done" },
    ],
  },
  {
    cadence: "Every quarter",
    tasks: [
      { task: "Federal payroll tax return filed", status: "done" },
      { task: "Utah withholding return and payment filed", status: "done" },
      {
        task: "Utah unemployment wage report filed with Workforce Services",
        status: "upcoming",
      },
    ],
  },
  {
    cadence: "Once a year",
    tasks: [
      { task: "Owner W-2 salary reviewed for reasonableness", status: "upcoming" },
      { task: "W-2s prepared for every employee", status: "upcoming" },
      { task: "1099s prepared for every contractor", status: "upcoming" },
    ],
  },
];

// Status is spelled out in text next to the icon, so color is never the only cue.
const STATUS_STYLES: Record<
  Status,
  { label: string; pill: string; icon: typeof CheckIcon }
> = {
  done: {
    label: "Complete",
    pill: "border-emerald-300 bg-emerald-50 text-accent-strong",
    icon: CheckIcon,
  },
  upcoming: {
    label: "Upcoming",
    pill: "border-blue-300 bg-blue-50 text-info",
    icon: CalendarIcon,
  },
};

/** Illustrative recurring-task checklist for the payroll service page. */
export function PayrollChecklistCard() {
  return (
    <CardFrame
      title="Payroll Compliance Checklist"
      subtitle="What we handle each pay period, quarter, and year"
      badge="Sample checklist"
      caption="Illustrative example. Your own checklist reflects your pay schedule, your Utah filing frequency, and the people you employ."
    >
      <div className="divide-y divide-line">
        {GROUPS.map((group) => (
          <div key={group.cadence} className="px-5 py-4">
            <p className="text-xs font-semibold tracking-wide text-muted uppercase">
              {group.cadence}
            </p>
            <ul className="mt-3 space-y-3">
              {group.tasks.map(({ task, status }) => {
                const { label, pill, icon: Icon } = STATUS_STYLES[status];
                return (
                  <li
                    key={task}
                    className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5"
                  >
                    <span className="text-sm font-medium text-ink">{task}</span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${pill}`}
                    >
                      <Icon className="size-3.5" />
                      {label}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </CardFrame>
  );
}
