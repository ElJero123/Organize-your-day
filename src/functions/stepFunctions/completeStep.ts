import { toast } from "sonner"
import { supabase } from "../../supabase/createClient"
import type { TasksWithAllInfo } from "../../types/types"

export const completeStepFn = async ({ 
    indexTask, 
    indexStep,
    tasks 
}: {
    indexTask: number,
    indexStep: number,
    tasks: TasksWithAllInfo[],
}) => {
    const updatedSteps = tasks.map((task, tIndex) => (
        tIndex === indexTask
        ? {
            ...task,
            task_steps: task.task_steps.map((step, sIndex) => (
                sIndex === indexStep
                ? { ...step, is_completed: !step.is_completed }
                : step
            ))
        }
        : task
    ))
        
    const { error } = await supabase.from('tasks').update({
        task_steps: updatedSteps[indexTask].task_steps
    }).eq('task_id', tasks[indexTask].task_id)

    if (error) {
        toast.error('Error updating step: ' + error.message)
        return { error: error.message }
    }
        
    return updatedSteps
}