export default interface task {
    id: number;
    creator: number;
    participants?: number[];
    title: string;
    content?: string;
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

export default interface project {
    id: number;
    title: string;
    responsible: number;
    description: string;
    startDate: string;
    endDate: string;
    participants?: number[];
}