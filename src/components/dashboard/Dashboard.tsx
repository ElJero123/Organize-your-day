import { ClipboardDocumentCheckIcon, LightBulbIcon, NumberedListIcon } from "@heroicons/react/24/outline";
import { AnimateText } from "./AnimateText";
import { useEffect, useState, type FormEvent } from "react";
import type { Step, TasksClient } from "../../types/types";
import ListSteps from "./Tasks/ListSteps";
import { supabase } from "../../supabase/createClient";
import { handleSubmitTask } from "../../functions/tasksFunctions/addTask/handleSubmitTask";
import ListTasks from "./Tasks/ListTasks";
import { getUserId } from "../../functions/getOnlyUserId";
import { toast } from "sonner";

export function Dashboard() {
    const [tasks, setTasks] = useState<TasksClient[]>([])
    const [stepTasks, setStepTasks] = useState(false)
    const [nameTask, setNameTask] = useState('')
    const [loading, setLoading] = useState(true)
    const [lgTasks, setLgTasks] = useState(0)
    const [steps, setSteps] = useState<Step[]>([{
        numberStep: 0,
        stepContent: ''
    }])

    useEffect(() => {
        const getTasks = async () => {
            const userId = await getUserId()

            if (!userId) return

            const { data, error } = await supabase.from('tasks').select('*').eq('user_id', userId)

            if (error) {
                toast.error('Error fetching tasks: ' + error.message)
                return
            }

            setLgTasks(data.length)

            const filteredTasks = data.filter(task => !task.is_completed)

            const tasksObject = filteredTasks.map(task => ({
                task_name: task.task_name,
                task_steps: task.task_steps,
                task_id: task.task_id,
                is_completed: task.is_completed,
                created_at: task.created_at
            }))

            setTasks(tasksObject.slice(0, 2))
            setLoading(false)
        }

        getTasks()
    }, [])

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        const userId = await getUserId() ?? ''
        await handleSubmitTask({ nameTask, userId, stepTasks, steps, setNameTask, setTasks })

        setSteps([{
            numberStep: 0,
            stepContent: ''
        }])
    }
    

    return (
        <main className="min-h-screen w-full flex flex-col items-center justify-center">
            <div className="flex-1 md:mt-75 mt-50">
               <AnimateText />
                <form onSubmit={handleSubmit} className="w-full z-1 flex flex-col items-start justify-center gap-5">
                    <div className="w-full z-1 flex gap-2 justify-center items-start mt-10">
                        <div className="p-3 rounded-lg focus:outline-0 bg-transparent border 
                            border-white/30 focus:border-(--secondary-color) transition-all duration-200 
                            focus:ring-0 shadow-[0_0px_10px_0_rgba(95,169,208,0.3)] cursor-pointer group">
                                <button
                                    type="button" 
                                    className="relative w-full flex items-center justify-center"
                                    onClick={() => setStepTasks(!stepTasks)}
                                >
                                    <NumberedListIcon className="w-6 h-6" />

                                    {
                                        stepTasks ? <span className="absolute -bottom-7 text-xs text-(--secondary-color) rounded opacity-0 group-hover:opacity-100 transition-all duration-200">
                                            close
                                        </span> : 
                                        <span className="absolute right-10 text-xs text-(--secondary-color) rounded opacity-0 group-hover:opacity-100 transition-all duration-200">
                                            Add Tasks with steps
                                        </span>
                                    }
                                </button>
                        </div>
                        <input 
                            type="text" 
                            placeholder="Type your task here..."
                            value={nameTask}
                            onChange={(e) => setNameTask(e.target.value)}
                            className="w-[90%] md:w-[70%] lg:w-[700px] p-3 rounded-lg focus:outline-0 bg-transparent border 
                            border-white/30 focus:border-(--secondary-color) transition-all duration-200 
                            focus:ring-0 shadow-[0_0px_10px_0_rgba(95,169,208,0.3)]"
                        />
                        <button 
                            className="
                                relative
                                z-1 text-xs sm:text-base
                                flex justify-center items-center
                                p-3 w-[150px] rounded-lg
                                bg-(--primary-color)/10
                                border border-(--secondary-color)/30
                                backdrop-blur-md
                                shadow-[0_5px_10px_0_rgba(95,169,208,0.3)]
                                text-(--secondary-color) font-semibold
                                transition-all duration-300 ease-in-out
                                hover:scale-105
                            "
                            type="submit">
                                Add Task
                        </button>
                    </div>
                    {
                        stepTasks && <ListSteps steps={steps} setSteps={setSteps} />
                    }
                </form>
                <div className="w-full">
                    {/* Task List will go here */}
                    {
                        lgTasks === 0 && !loading ? <div className="pt-15 flex flex-col justify-center items-center animate-blurred-fade-in">
                            <LightBulbIcon className="w-30 h-30 opacity-20 text-(--secondary-color) animate-pulse drop-shadow-[0_0_10px_#5fa9d0]"/>
                            <p className="font-semibold text-sm text-center">💡 It’s empty here… <br /> 
                                <span className="neon-text">add your first task to get started!</span>
                            </p>
                        </div> 
                        : loading ? <div className="w-full flex items-center justify-center mt-25">
                            <span className="loader"></span>
                        </div>
                        : lgTasks > 0 && tasks.length === 0 && !loading ? <div className="pt-15 flex flex-col justify-center items-center animate-blurred-fade-in">
                            <ClipboardDocumentCheckIcon className="w-30 h-30 opacity-20 text-(--secondary-color) animate-pulse drop-shadow-[0_0_10px_#5fa9d0]"/>
                            <p className="font-semibold text-sm text-center">Congratulations 🎉 <br /> 
                                <span className="neon-text">You have already completed all tasks</span>
                            </p>
                        </div>
                        : <ListTasks tasks={tasks} />
                    }
                </div> 
            </div>
            
        </main>
    )
}