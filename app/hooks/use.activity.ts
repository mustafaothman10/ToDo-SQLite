import { useState } from "react";
import { activityStorage } from "~/services/activity.storage";
import type Activity from "~/types/activity.type";


export function useActivities() {
    const [activities, setActivities] = useState<Activity[]>(
        () => activityStorage.getAll()
    );

    function addActivity({ task, participant, action, date, time }: Omit<Activity, "id">) {
        const existingActivities = activityStorage.getAll();
        const id = existingActivities.reduce(
            (highestId, activity) => Math.max(highestId, activity.id),
            0
        ) + 1;
        const activity: Activity = {
            id,
            task,
            participant,
            action,
            date,
            time
        };

        activityStorage.create(activity);
        setActivities(activityStorage.getAll());
    }

    function removeActivity(id: number) {
        activityStorage.delete(id);
        setActivities(activityStorage.getAll());
    }

    return {
        activities,
        addActivity,
        removeActivity
    };
}