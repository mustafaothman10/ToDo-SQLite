export default interface task {
    id: number;
    participant: number;
    title: string;
    content: string;
    date: string;
    time: string;
}

export default interface participant {
    id: number;
    name: string;
    email: string;
    phone: string;
}

export default interface activityRow {
    id: number;
    task: number;
    participant: number;
    action: string;
    date: string;
    time: string;
}