import type { Category } from "./Category";

export type Task = {
    id?: number;
    title: string;
    content: string | null
    createdAt?: string;
    updatedAt?: string;
    categories?: Category[];
    taskCompleted?: boolean;
}