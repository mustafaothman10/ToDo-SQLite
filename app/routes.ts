import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("projects", "routes/projects.tsx"),
  route("tasks", "routes/tasks.tsx"),
  route("activity", "routes/activity.tsx"),
  route("participants", "routes/participants.tsx"),
] satisfies RouteConfig;
