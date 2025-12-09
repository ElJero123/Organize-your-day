import type { Dispatch, SetStateAction } from "react";
import type { TasksWithAllInfo } from "../../../types/types";
import { supabase } from "../../../supabase/createClient";
import { toast } from "sonner";

export const deleteTaskFn = async ({
    task,
    setTasks
}: {
    task: TasksWithAllInfo,
    setTasks: Dispatch<SetStateAction<TasksWithAllInfo[]>>
}) => {
    const { error } = await supabase.from('tasks').delete().eq('task_id', task.task_id)

    if (error) {
        toast.error('Error on deleting task' + error.message)
        return
    }

    setTasks(prev => prev.filter(currTask => task.task_id !== currTask.task_id))
    toast.success('Task deleted successfully')
} 