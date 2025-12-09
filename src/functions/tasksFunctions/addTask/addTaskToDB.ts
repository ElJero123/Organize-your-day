import { supabase } from "../../../supabase/createClient"

export const addSingleTaskToDB = async ({ userId, nameTask }: { userId: string, nameTask: string }) => {
    const { data, error } = await supabase.from('tasks').insert({
        user_id: userId,
        task_name: nameTask,
        task_steps: [{
            stepContent: nameTask,
            isCompleted: false
        }]
    }).select()

    return { data, error }
}

export const addTaskWithStepsToDB = async ({ userId, nameTask, stepsContentArr }: { userId: string, nameTask: string, stepsContentArr: { stepContent: string, is_completed: boolean }[] }) => {
    const { data, error } = await supabase.from('tasks').insert({
        user_id: userId,
        task_name: nameTask,
        task_steps: stepsContentArr
    }).select()

    return { data, error }
}