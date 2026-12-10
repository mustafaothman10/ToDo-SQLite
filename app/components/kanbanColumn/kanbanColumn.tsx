export interface KanbanColumnProps {
    id: number;
    title: string;
}

export default function kanbanColumn({ id, title }: KanbanColumnProps) {


    return (
        <div
            key={id}
            className="m-auto w-[40%] flex flex-col gap-2 rounded-lg bg-slate-100 p-4 shadow-md"
        >
            <h3 className="text-lg font-semibold m-auto">{title}</h3>
        </div>
    )
}