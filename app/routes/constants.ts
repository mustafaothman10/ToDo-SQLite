import { ClipboardCheck, FolderPlus, UserPlus } from "lucide-react";

export const actions = [
    {
        type: "participant" as const,
        label: "Add participant",
        description: "Invite someone to a project",
        icon: UserPlus,
        color: "bg-violet-50 text-violet-700",
    },
    {
        type: "task" as const,
        label: "Add task",
        description: "Create a new piece of work",
        icon: ClipboardCheck,
        color: "bg-sky-50 text-sky-700",
    },
    {
        type: "project" as const,
        label: "Add project",
        description: "Start a new project",
        icon: FolderPlus,
        color: "bg-emerald-50 text-emerald-700",
    },
];
