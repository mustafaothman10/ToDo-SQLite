import { ClipboardList, FolderKanban, History, Layers3 } from "lucide-react";

export const navigation = [
    { label: "Home", to: "/", icon: Layers3, end: true },
    { label: "Projects", to: "/projects", icon: FolderKanban },
    { label: "Tasks", to: "/tasks", icon: ClipboardList },
    { label: "Participants", to: "/participants", icon: History },
    { label: "Activity", to: "/activity", icon: History },
];