import type { HTMLAttributes } from "react";

export type ProjectStatus = "planning" | "in-progress" | "completed" | "on-hold" | "archived";

const labels: Record<ProjectStatus, string> = {
  planning: "Planning",
  "in-progress": "In Progress",
  completed: "Completed",
  "on-hold": "On Hold",
  archived: "Archived",
};

const statusStyles: Record<ProjectStatus, string> = {
  planning: "text-status-planning",
  "in-progress": "text-status-progress",
  completed: "text-status-completed",
  "on-hold": "text-status-on-hold",
  archived: "text-status-archived",
};

export function StatusLabel({
  status,
  className = "",
  ...props
}: HTMLAttributes<HTMLSpanElement> & { status: ProjectStatus }) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-xs font-semibold ${statusStyles[status]} ${className}`}
      {...props}
    >
      <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
      {labels[status]}
    </span>
  );
}
