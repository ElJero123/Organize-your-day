import confetti from "canvas-confetti"
import type { TasksWithAllInfo } from "../../../types/types"
import type { Dispatch, SetStateAction } from "react"
import { completeTaskInDB } from "./completeTaskInDB"
import { updateUserStreak } from "../streak/updateUserStreak"
import { toast } from "sonner"

export const completeTaskFn = async ({
    indexTask,
    tasks,
    setTasks
} : {
    indexTask: number,
    tasks: TasksWithAllInfo[],
    setTasks: Dispatch<SetStateAction<TasksWithAllInfo[]>>
}) => {
    const task = tasks[indexTask]
    const conditionalsExp = task.task_name === task.task_steps[0].stepContent ? 10
    : 10 + (task.task_steps.length * 5)

    const isCompleteBeforeTime = () => {
        const createdAt = new Date(task.created_at + 'Z')
        const now = new Date()

        const diffInMs = now.getTime() - createdAt.getTime()
        const diffInMinutes = diffInMs / (1000 * 60)
        return diffInMinutes < 30
    }

    if (isCompleteBeforeTime()) {
        toast.error('Cannot complete task before 30 minutes of its creation.')
        return
    }

    if (task.is_completed) {
        toast.error('Task is already completed.')
        return
    }

    const allStepsCompleted = task.task_steps.every(step => step.is_completed)

    if (!allStepsCompleted && conditionalsExp > 10) {
        toast.error('All steps must be completed to complete the task.')
        return
    }

    await completeTaskInDB(task.task_id, conditionalsExp)
    await updateUserStreak()
    
    setTasks(prev => prev.map((taskE, index) => (
        index === indexTask
        ? { ...taskE, is_completed: true }
        : taskE
    )))
    toast.success(`Task completed successfully!, you earned ${conditionalsExp} EXP.`)
    confetti()
}