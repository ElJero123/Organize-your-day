import { getTasks } from "./getTasks"

export const getPercentage = async () => {
    const tasks = await getTasks()
    
    if (!tasks || 'error' in tasks) return { completedTasks: 0, noCompletedTasks: 0 }
    
    const completedTasks = tasks.filter(task => task.is_completed).length
    const noCompletedTasks = tasks.filter(task => !task.is_completed).length

    const getPercentage = (number: number) => {
        const totalTasks = completedTasks + noCompletedTasks
        if (totalTasks === 0) return 0
        return Math.round((number / totalTasks) * 100)
    }

    return { completedTasks: getPercentage(completedTasks), noCompletedTasks: getPercentage(noCompletedTasks) }
}