export default interface task {
    id: number;
    creator: number;
    participants?: number[];
    title: string;
    content?: string;
    date: string;
    time: string;
}