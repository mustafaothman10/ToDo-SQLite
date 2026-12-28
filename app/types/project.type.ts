export default interface Project {
    id: number;
    title: string;
    responsible: number;
    description: string;
    startDate: string;
    endDate: string;
    participants?: number[];
    status: string;
}

