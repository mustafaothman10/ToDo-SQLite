import { storage } from "~/lib/storage";
import type User from "~/types/user.type";


const STORAGE_KEY = "users";

export const userStorage = {
    getAll(): User[] {
        return storage.get<User[]>(STORAGE_KEY, []);
    },
    getById(id: string): User | undefined {
        return this.getAll().find(user => user.id === id);
    },

    create(user: User): User {
        const users = this.getAll();

        users.push(user);

        storage.set(STORAGE_KEY, users);

        return user;
    },

    update(id: string, updatedData: Partial<User>): void {
        const users = this.getAll().map(user =>
            user.id === id
                ? { ...user, ...updatedData, id: user.id }
                : user
        );

        storage.set(STORAGE_KEY, users);
    },

    delete(id: string): void {
        const users = this.getAll().filter(
            user => user.id !== id
        );

        storage.set(STORAGE_KEY, users);
    }
};