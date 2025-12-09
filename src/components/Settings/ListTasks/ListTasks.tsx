import { useEffect, useState } from "react"
import type { TaskNameForUpdate, TasksWithAllInfo } from "../../../types/types"
import { ArrowTopRightOnSquareIcon, CheckBadgeIcon, CheckCircleIcon, ChevronDownIcon, TrashIcon } from "@heroicons/react/24/outline"
import ListTaskSteps from "./ListTaskSteps"
import { completeStepFn } from "../../../functions/stepFunctions/completeStep"
import { openStepsFn } from "../../../functions/stepFunctions/openSteps"
import { getTasks } from "../../../functions/tasksFunctions/getTasks/getTasks"
import { deleteStepFn } from "../../../functions/stepFunctions/deleteStep"
import { updateTaskNameFn } from "../../../functions/tasksFunctions/updateTasks/updateNameTask"
import { completeTaskFn } from "../../../functions/tasksFunctions/completeTask/completeTask"
import { deleteTaskFn } from "../../../functions/tasksFunctions/deleteTask/deleteTask"

export default function ListTasksFull() {
    const [tasks, setTasks] = useState<TasksWithAllInfo[]>([])
    const [updateNameTask, setUpdateNameTask] = useState<TaskNameForUpdate[]>([])

    useEffect(() => {
        const fetchTasks = async () => {
            const tasks = await getTasks()

            if (tasks && !('error' in tasks)) {
                const tasksUpdateName = tasks.map((task, index) => ({
                    indexTask: index,
                    nameTask: task.task_name,
                    isUpdating: false
                }))


                setUpdateNameTask(tasksUpdateName)
                setTasks(tasks)
                return
            }
        }

        fetchTasks()
    }, [])


    const openSteps = (taskId: string) => {
        setTasks(prev => openStepsFn({ tasks: prev, taskId }))
    }

    const completeStep = async (indexTask: number, indexStep: number) => {
        const updatedSteps = await completeStepFn({ indexTask, indexStep, tasks })
        
        if (updatedSteps && !('error' in updatedSteps)) {
            setTasks(updatedSteps)
        }
    }

    const deleteStep = async (indexTask: number, indexStep: number) => {
        const updatedSteps = await deleteStepFn({ indexTask, indexStep, tasks })
        
        if (updatedSteps && !('error' in updatedSteps)) {
            setTasks(updatedSteps)
        }
    }

    const completeTask = async (indexTask: number) => {
        await completeTaskFn({ indexTask, tasks, setTasks })
    }

    const deleteTask = async (task: TasksWithAllInfo) => {
        await deleteTaskFn({ task, setTasks })
    } 

    const handleChangeTaskName = (value: string, tIndex: number) => {
        setUpdateNameTask(prev => prev.map((task, index) => (
            index === tIndex
            ? { ...task, nameTask: value }
            : task
        )))
    }

    const handleUpdateTaskName = async ({ tIndex }: { tIndex: number }) => {
        await updateTaskNameFn({ tIndex, setUpdateNameTask, updateNameTask, tasks, setTasks })
    }

    return (
        <section>
            <div className="w-full flex flex-col gap-8 md:gap-3 sm:items-stretch items-start mt-2">
                {
                    tasks.map((task, tIndex) => (
                        <div>
                            <div className="w-full flex flex-col-reverse md:flex-row items-center gap-2" key={task.task_id}>
                                <div className="h-[50px] w-[200px] sm:w-full 
                                flex flex-col md:flex-row md:items-center justify-between md:gap-4 p-6 rounded-2xl 
                                shadow-[0_0px_15px_0_rgba(95,169,208,0.3)] 
                                bg-[#020617]/10 border border-(--secondary-color)/20 
                                relative overflow-hidden flex-1"
                                >
                                    <div className="blur-md absolute inset-0 bg-linear-to-br z-0 from-(--primary-color)/10 to-transparent pointer-events-none"></div>

                                    <div className="flex items-center gap-2 -ml-2">
                                        {task.have_steps && 
                                            <button onClick={() => openSteps(task.task_id)}>
                                                {
                                                    !task.is_opened 
                                                    ? <ChevronDownIcon className="w-5 h-5"/>
                                                    : <ChevronDownIcon className="w-5 h-5 rotate-180"
                                                />}
                                            </button>
                                        }
                                        {
                                            updateNameTask[tIndex].isUpdating ? <input 
                                                value={updateNameTask[tIndex].nameTask}
                                                onChange={(e) => handleChangeTaskName(e.target.value, tIndex)}
                                                type="text" 
                                                disabled={!updateNameTask[tIndex].isUpdating} 
                                                className={`text-(--secondary-color) font-semibold z-1 relative
                                                focus:outline-none bg-transparent ${task.is_completed && 'line-through'} ${!updateNameTask[tIndex].isUpdating ? 'cursor-default' : 'border-b border-(--secondary-color)/50'}`} 
                                            />
                                            : <h3 className={`text-(--secondary-color) font-semibold z-1 relative
                                                ${task.is_completed && 'line-through'}`}>
                                                {task.task_name}
                                            </h3>
                                        }
                                    </div>

                                    <div>
                                        <span className="text-sm text-(--secondary-color)/70 z-1 relative">
                                            {new Date(task.created_at + 'Z').toLocaleDateString('en-US', {
                                                year: 'numeric',
                                                month: 'short',
                                                day: 'numeric',
                                                hour: '2-digit',
                                                minute: '2-digit'
                                            })}
                                        </span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                   {!task.is_completed && <button className="
                                        relative
                                        z-1
                                        flex justify-center items-center
                                        p-3 w-[50px] rounded-lg
                                        bg-(--primary-color)/10
                                        border border-(--secondary-color)/30
                                        backdrop-blur-md
                                        shadow-[0_5px_10px_0_rgba(95,169,208,0.3)]
                                        text-(--secondary-color) font-semibold
                                        transition-all duration-300 ease-in-out
                                        hover:scale-105"
                                        onClick={() => handleUpdateTaskName({ tIndex })}
                                    >
                                        {
                                            !updateNameTask[tIndex].isUpdating
                                            ? <ArrowTopRightOnSquareIcon className="w-6 h-6" />
                                            : <CheckCircleIcon className="w-6 h-6" />
                                        }
                                    </button>}
                                    <button className="
                                        relative
                                        z-1
                                        flex justify-center items-center
                                        p-3 w-[50px] rounded-lg
                                        bg-(--primary-color)/10
                                        border border-(--secondary-color)/30
                                        backdrop-blur-md
                                        shadow-[0_5px_10px_0_rgba(95,169,208,0.3)]
                                        text-(--secondary-color) font-semibold
                                        transition-all duration-300 ease-in-out
                                        hover:scale-105"
                                        onClick={() => deleteTask(task)}
                                    >
                                        <TrashIcon className="w-6 h-6" />
                                    </button>
                                    {!task.is_completed && <button className="
                                        relative
                                        z-1
                                        flex justify-center items-center
                                        p-3 w-[50px] rounded-lg
                                        bg-(--primary-color)/10
                                        border border-(--secondary-color)/30
                                        backdrop-blur-md
                                        shadow-[0_5px_10px_0_rgba(95,169,208,0.3)]
                                        text-(--secondary-color) font-semibold
                                        transition-all duration-300 ease-in-out
                                        hover:scale-105"
                                        onClick={() => completeTask(tIndex)}
                                    >
                                        <CheckBadgeIcon className="w-6 h-6" />
                                    </button>} 
                                </div>
                                
                            </div>
                            <div className="flex flex-col gap-3 jusitfy-center mt-2">
                               {
                                    task.is_opened &&
                                    task.task_steps.map((stepObj, sIndex) => (
                                        <ListTaskSteps
                                        task={task} 
                                        stepObj={stepObj} 
                                        sIndex={sIndex} 
                                        tIndex={tIndex} 
                                        completeStep={completeStep} 
                                        deleteStep={deleteStep}
                                        />
                                    ))
                                } 
                            </div>
                        </div>
                    ))
                }
            </div>
        </section>
    )
}



