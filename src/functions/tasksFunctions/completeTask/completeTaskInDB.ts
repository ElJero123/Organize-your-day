import { toast } from "sonner"
import { supabase } from "../../../supabase/createClient"

export const completeTaskInDB = async (taskId: string, newExp: number) => {
    const { error } = await supabase.from('tasks').update({
        is_completed: true
    }).eq('task_id', taskId)

    await supabase.rpc('sum_exp', { newexp: newExp })

    if (error) {
        toast.error('Error completing task: ' + error?.message)
        return
    }
} 