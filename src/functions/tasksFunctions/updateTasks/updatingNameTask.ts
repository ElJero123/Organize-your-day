import type { Dispatch, SetStateAction } from "react"
import type { TaskNameForUpdate } from "../../../types/types"

export const updatingNameTask = (tIndex: number, setUpdateNameTask: Dispatch<SetStateAction<TaskNameForUpdate[]>>) => {
    setUpdateNameTask(prev => prev.map((task, index) => (
        index === tIndex
        ? { ...task, isUpdating: !task.isUpdating }
        : task
    )))
}