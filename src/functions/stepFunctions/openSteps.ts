import type { TasksWithAllInfo } from "../../types/types"

export const openStepsFn = ({ tasks, taskId }: { tasks: TasksWithAllInfo[], taskId: string }) => {
    return tasks.map(task => ({
        ...task,
        is_opened: task.task_id === taskId ? !task.is_opened : task.is_opened
    }))
}