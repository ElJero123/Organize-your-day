import { useEffect, useState } from 'react';
import { PieChart, Pie, Cell, Label, ResponsiveContainer } from 'recharts';
import { getPercentage } from '../../functions/tasksFunctions/getTasks/getTasksForGraphics';

const COLORS = ['#cbecff', '#02061700'];

export default function TaskCompletedBar() {
    const [width, setWidth] = useState(window.innerWidth)
    const [tasksPecentage, setTasksPercentage] = useState<{ completed: number, noCompleted: number }>({
        completed: 0,
        noCompleted: 0
    })

    useEffect(() => {
        const onResize = () => {
            setWidth(window.innerWidth)
        } 

        const getTasksFn = async () => {
            const percentageTasks = await getPercentage()

            if (!percentageTasks) return

            const { completedTasks, noCompletedTasks } = percentageTasks

            setTasksPercentage({
                completed: completedTasks,
                noCompleted: completedTasks === 0 ? 100 : noCompletedTasks
            })
        }

        getTasksFn()

        window.addEventListener('resize', onResize)
        return () => window.removeEventListener('resize', onResize)
    }, [window.innerWidth])

    return (
        <div className="flex flex-col lg:flex-row w-full items-center justify-center gap-5">
            <ResponsiveContainer width={width > 720 ? 300 : 200} height={width > 720 ? 301 : 201}>
                <PieChart>
                    <Pie
                    data={[{
                        name: 'Completed Tasks', 
                        value: tasksPecentage.completed
                    }, {
                        name: 'No Completed Tasks',
                        value: tasksPecentage.noCompleted
                    }]}
                    cx="50%" cy="50%"
                    innerRadius={width > 720 ? 120 : 70}
                    outerRadius={width > 720 ? 150 : 85}
                    paddingAngle={0}
                    stroke='#cbecff'
                    dataKey="value"
                    >
                    <Cell key={`cell-${COLORS[0]}`} fill={COLORS[0]} />
                    <Cell key={`cell-${COLORS[1]}`} fill={COLORS[1]} />
                    <Label
                        value="Tasks Percentage"
                        position="center"
                        style={{ fontSize: `${width > 720 ? '16px' : '12px'}`, fill: '#cbecff' }}
                    />
                    </Pie>
                </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-col gap-2 lg:items-start items-center justify-center">
                <div className="flex gap-2 items-center">
                    <div className="bg-(--secondary-color) w-5 h-5 rounded-full" />
                    <p>{tasksPecentage.completed}% of the tasks Completed</p>
                </div>
                <div className="flex gap-2 items-center">
                    <div className="w-5 h-5 rounded-full bg-transparent border border-(--secondary-color)" />
                    <p>{tasksPecentage.noCompleted}% of the tasks Incompleted</p>
                </div>
            </div>
        </div>
    );
}