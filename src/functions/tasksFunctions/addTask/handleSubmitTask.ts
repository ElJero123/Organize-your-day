import type { Dispatch, SetStateAction } from "react"
import type { Step, TasksClient } from "../../../types/types"
import { updateState } from "./updateState"
import { addSingleTaskToDB, addTaskWithStepsToDB } from "./addTaskToDB"
import { toast } from "sonner"

export const handleSubmitTask = async ({ 
    nameTask, 
    userId, 
    stepTasks, 
    setTasks, 
    setNameTask,
    steps 
}: {
    nameTask: string | null,
    userId: string,
    stepTasks: boolean,
    setTasks: Dispatch<SetStateAction<TasksClient[]>>,
    setNameTask: Dispatch<SetStateAction<string>>,
    steps: Step[]
}) => {
    if (!nameTask) {
        toast.error('You must name task')
        return
    }

    if (nameTask.length < 4) {
        toast.error('Name must have 4 characters or more')
        return
    }

    if (!stepTasks) {
        const { data, error } = await addSingleTaskToDB({ userId, nameTask })
        const task = data && data[0]
        updateState({ task: task, error, setTasks, setNameTask })

        return
    }
        
    // if steps arr has a empty content and is too short: false, btw: true
    const isEmptySteps = steps.every(step => step.stepContent !== '' && step.stepContent?.length! > 3)
    
    if (!isEmptySteps) {
        toast.error('One of steps are empty or are too short')
        return
    }

    const stepsContentArr = steps.map(step => ({
        stepContent: step.stepContent!,
        is_completed: false
    }))

    const { data, error } = await addTaskWithStepsToDB({ userId, nameTask, stepsContentArr })
    const task = data && data[0]
    updateState({ task: task, error, setTasks, setNameTask })

    return
}