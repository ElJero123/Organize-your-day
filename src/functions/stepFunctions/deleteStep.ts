import { toast } from "sonner"
import { supabase } from "../../supabase/createClient"
import type { TasksWithAllInfo } from "../../types/types"

export const deleteStepFn = async ({ indexTask, indexStep, tasks }: {
    indexTask: number,
    indexStep: number,
    tasks: TasksWithAllInfo[]
}) => {
    if (indexStep < 1) {
        toast.error('Cannot delete the first step.')
        return { error: 'Cannot delete the first step.' }
    }
    
    const updatedSteps = tasks.map((task, tIndex) => (
        tIndex === indexTask
        ? {
            ...task,
            task_steps: task.task_steps.filter((_, sIndex) => sIndex !== indexStep)
        }
        : task
    ))
    
    const { error } = await supabase.from('tasks').update({
        task_steps: updatedSteps[indexTask].task_steps
    }).eq('task_id', tasks[indexTask].task_id)
    
    if (error) {
        toast.error('Error deleting step: ' + error.message)
        return { error: error.message }
    }
    
    toast.success('Step deleted successfully.')
    return updatedSteps
}