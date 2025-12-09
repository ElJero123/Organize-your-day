import { toast } from "sonner"
import { supabase } from "../../../supabase/createClient"
import type { TasksWithAllInfo } from "../../../types/types"
import { getUserId } from "../../getOnlyUserId"

export const getTasks = async () => {
    const userId = await getUserId()

    if (!userId) return

    const { data, error } = await supabase.from('tasks').select('*').eq('user_id', userId)

    if (error) {
        toast.error('Error fetching tasks: ' + error.message)
        return { error: error.message }
    }

    const tasksWithInfo: TasksWithAllInfo[] = data.map(task => ({
        task_id: task.task_id,
        task_name: task.task_name,
        task_steps: task.task_steps,
        is_completed: task.is_completed,
        created_at: task.created_at,
        have_steps: (task.task_steps[0].stepContent.toLowerCase() !== task.task_name.toLowerCase()),
        is_opened: false
    }))

    return tasksWithInfo
}