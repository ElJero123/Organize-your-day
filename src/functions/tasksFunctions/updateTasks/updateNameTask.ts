import type { Dispatch, SetStateAction } from "react"
import type { TaskNameForUpdate, TasksWithAllInfo } from "../../../types/types"
import { updatingNameTask } from "./updatingNameTask"
import { updateContentStepDB } from "./updateContentStepDB"
import { UpdateTaskNameDB } from "./updateTaskNameDB"
import { toast } from "sonner"

export const updateTaskNameFn = async ({ 
    tIndex,
    setUpdateNameTask,
    updateNameTask,
    tasks, 
    setTasks
}: { 
    tIndex: number,
    setUpdateNameTask: Dispatch<SetStateAction<TaskNameForUpdate[]>>,
    updateNameTask: TaskNameForUpdate[],
    tasks: TasksWithAllInfo[],
    setTasks: Dispatch<SetStateAction<TasksWithAllInfo[]>>
}) => {
    // para accionar la actualizacion del nombre de la tarea
    if (!updateNameTask[tIndex].isUpdating) {
        updatingNameTask(tIndex, setUpdateNameTask)
        return 
    }
        
    // si el nombre que se va a cambiar es el mismo que el actual no es valido
    if (updateNameTask[tIndex].nameTask === tasks[tIndex].task_name) {
        toast.error('Task name is the same as before.')
        updatingNameTask(tIndex, setUpdateNameTask)
        return
    }

    // si el nombre que se va a cambiar es igual al contenido del primer paso no es valido
    if (updateNameTask[tIndex].nameTask === tasks[tIndex].task_steps[0].stepContent) {
        toast.error('Task name cannot be the same as the first step content.')
        updatingNameTask(tIndex, setUpdateNameTask)
        return
    }
         
    // Acciones necesarias para tareas que no tienen pasos personalizados, 
    // se actualiza el nombre de la tarea y el contenido del primer paso
    if (tasks[tIndex].task_name === tasks[tIndex].task_steps[0].stepContent) {
        const updatedTasks = tasks.map((task, index) => (
            index === tIndex
            ? {
                ...task,
                task_steps: task.task_steps.map((step, sIndex) => (
                    sIndex === 0
                    ? { ...step, stepContent: updateNameTask[tIndex].nameTask }
                    : step
                ))
            }
            : task
        ))

        const error = await updateContentStepDB({ tIndex, updatedTasks, tasks })

        if (error) {
            toast.error('Error updating step content: ' + error.message)
            return
        }

        setTasks(updatedTasks)
    }

    const { data, error }  = await UpdateTaskNameDB({ tIndex, updateNameTask, tasks })

    if (error) {
        toast.error('Error updating task name: ' + error.message)
        return 
    }

    setTasks(prev => prev.map((task, index) => (
        index === tIndex
        ? { ...task, task_name: data.task_name }
        : task
    )))
    toast.success('Task name updated successfully.')
    updatingNameTask(tIndex, setUpdateNameTask)
}