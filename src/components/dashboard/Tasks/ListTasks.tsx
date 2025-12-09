import type { TasksClient } from "../../../types/types"

export default function ListTasks({ tasks }: { tasks: TasksClient[] }) {
    return (
        <section className="w-full flex flex-col mt-5 gap-3 justify-start items-start">
            <h2 className="neon-text text-lg">Some Pending Tasks</h2>
            <div className="w-full flex flex-col gap-3">
                {
                    tasks.map(task => (
                        <div className="h-[50px] w-full 
                        flex items-center justify-between gap-4 p-6 rounded-2xl 
                        shadow-[0_0px_15px_0_rgba(95,169,208,0.3)] 
                        bg-[#020617]/10 border border-(--secondary-color)/20 
                        relative overflow-hidden"
                        key={task.task_id}>
                            <div className="blur-md absolute inset-0 bg-linear-to-br z-0 from-(--primary-color)/10 to-transparent pointer-events-none"></div>

                            <div>
                                <h3 className="text-(--secondary-color) font-semibold z-1 relative">{task.task_name}</h3>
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
                    ))
                }
            </div>
            <div className="z-1">
                <a href="/settings/tasks" className="underline neon-text">View all tasks...</a>
            </div>
        </section>
    )
}