import type { ProjectCategory } from "@/schemas/content/project";

export type AnalyticsEvent =
  | { name: "view_project" }
  | { name: "view_thought" }
  | { name: "cv_download" }
  | { name: "outbound_link_click" }
  | { name: "contact_link_click" }
  | { name: "project_category_filter"; parameters: { category: ProjectCategory } }
  | { name: "theme_change"; parameters: { theme: "light" | "dark" } };

export type AnalyticsEventName = AnalyticsEvent["name"];
