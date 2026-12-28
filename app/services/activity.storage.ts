import { storage } from "~/lib/storage";
import type Activity from "~/types/activity.type";


const STORAGE_KEY = "activities";

export const activityStorage = {
    getAll(): Activity[] {
        return storage.get<Activity[]>(STORAGE_KEY, []);
    },

    getById(id: number): Activity | undefined {
        return this.getAll().find(activity => activity.id === id);
    },

    create(activity: Activity): Activity {
        const activities = this.getAll();

        activities.push(activity);
        storage.set(STORAGE_KEY, activities);

        return activity;
    },

    update(id: number, updatedData: Partial<Activity>): void {
        const activities = this.getAll().map(activity =>
            activity.id === id
                ? { ...activity, ...updatedData, id: activity.id }
                : activity
        );

        storage.set(STORAGE_KEY, activities);
    },

    delete(id: number): void {
        const activities = this.getAll().filter(
            activity => activity.id !== id
        );

        storage.set(STORAGE_KEY, activities);
    }
};
