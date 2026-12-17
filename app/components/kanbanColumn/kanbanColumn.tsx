export interface KanbanColumnProps {
    id: number;
    title: string;
    
}

export default function kanbanColumn({ id, title }: KanbanColumnProps) {


    return (
        <div
            className="m-auto w-[40%] flex flex-col gap-2 rounded-lg bg-slate-100 p-4 shadow-md"
        >
            <div
                key={id}
                className="m-auto"
            >
                <h3 className="text-lg font-semibold m-auto">{title}</h3>
            </div>
            <div className="m-auto w-[90%] gap-2 rounded-lg bg-slate-100 p-4 shadow-md">

            </div>
        </div>
    )
}