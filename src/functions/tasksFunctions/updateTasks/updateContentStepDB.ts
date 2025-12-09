import { supabase } from "../../../supabase/createClient"
import type { TasksWithAllInfo } from "../../../types/types"

export const updateContentStepDB = async ({
    tIndex,
    updatedTasks,
    tasks
}: {
    tIndex: number,
    updatedTasks: typeof tasks,
    tasks: TasksWithAllInfo[]
}) => {
    const { error } = await supabase.from('tasks').update({
        task_steps: updatedTasks[tIndex].task_steps
    }).eq('task_id', tasks[tIndex].task_id)

    return error
}