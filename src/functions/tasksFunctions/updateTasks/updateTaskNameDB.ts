import { supabase } from "../../../supabase/createClient"
import type { TaskNameForUpdate, TasksWithAllInfo } from "../../../types/types"

export const UpdateTaskNameDB = async ({
    tIndex,
    updateNameTask,
    tasks
}: {
    tIndex: number,
    updateNameTask: TaskNameForUpdate[],
    tasks: TasksWithAllInfo[]
}) => {
    const { data, error } = await supabase.from('tasks').update({
        task_name: updateNameTask[tIndex].nameTask
    }).eq('task_id', tasks[tIndex].task_id).select().maybeSingle()

    if (error) return { error }
    return { data }
}