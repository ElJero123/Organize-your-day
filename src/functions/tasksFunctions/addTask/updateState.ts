import type { PostgrestError } from "@supabase/supabase-js"
import type { Dispatch, SetStateAction } from "react"
import type { TasksClient } from "../../../types/types"
import { toast } from "sonner"

export const updateState = ({  
    error, 
    setTasks,
    task,
    setNameTask 
}: { 
    error: PostgrestError | null, 
    task: any 
    setTasks: Dispatch<SetStateAction<TasksClient[]>>,
    setNameTask: Dispatch<SetStateAction<string>> 
}) => {
    if (error) {
        toast.error(error.message)
        return
    }

    setTasks(prev => ([ ...prev, { 
        task_id: task.task_id,
        task_name: task.task_name,
        task_steps: task.task_steps,
        is_completed: task.is_completed,
        created_at: task.created_at
    }]))

    toast.success('Task added successfully')
    setNameTask('')
    return
}