export interface Task {
    id?: number;
    text: string;
    day: string;
    reminder: boolean;
    status?: 'todo' | 'in-progress' | 'done';
    userId?: string;
}