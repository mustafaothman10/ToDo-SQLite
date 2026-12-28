import { useState } from "react";
import { userStorage } from "~/services/user.storage";
import type User from "~/types/user.type";


export function useUsers() {
    const [users, setUsers] = useState<User[]>(
        () => userStorage.getAll()
    );

    function addUser({ first_name, email, last_name, phone, password }: User) {
        const user: User = {
            id: crypto.randomUUID(),
            first_name,
            email,
            last_name,
            phone,
            password
        };

        userStorage.create(user);

        setUsers(userStorage.getAll());
    }

    function removeUser(id: string) {
        userStorage.delete(id);

        setUsers(userStorage.getAll());
    }

    return {
        users,
        addUser,
        removeUser
    };
}