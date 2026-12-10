


import KanbanColumn from "../kanbanColumn/kanbanColumn";

export default function kanbanBoard() {


    return (
        <div className="flex flex-row gap-4 overflow-x-auto p-4">
            <KanbanColumn id={1} title={"In Investigation"} />
            <KanbanColumn id={2} title={"To Do"} />
            <KanbanColumn id={3} title={"In Progress"} />
            <KanbanColumn id={4} title={"Blocked"} />
            <KanbanColumn id={5} title={"Testing"} />
            <KanbanColumn id={6} title={"Done"} />
        </div>
    )
}