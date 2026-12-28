export default interface Task {
    id: number;
    creator: number;
    participants?: number[];
    description?: string;
    title: string;
    content?: string;
    date: string;
    time: string;
    project: string;
    dueDate: string;
    status: string;
}