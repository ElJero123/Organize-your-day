import { useEffect, useState } from 'react';
import { PieChart, Pie, Cell, Label, ResponsiveContainer } from 'recharts';
import { getLevelAndCurrAndLeft } from '../../functions/UserXp/getLevelAndCurrAndLeft';



const COLORS = ['#cbecff', '#02061700'];

export default function XPAndLevelBar() {
    const [width, setWidth] = useState(window.innerWidth)
    const [userXp, setUserXp] = useState<{ xpLeft: number, xpCurr: number, currLvl: number }>()
    const dataBar = [
        { name: 'curr XP', value: userXp?.xpCurr },
        { name: 'remaining XP', value: userXp?.xpLeft }
    ]

    useEffect(() => {
        const onResize = () => {
            setWidth(window.innerWidth)
        }

        const getXP = async () => {
            const xpData = await getLevelAndCurrAndLeft()
            console.log(xpData)

            if (xpData) {
                const { xpCurr, xpLeft, currLvl } = xpData

                setUserXp({
                    xpCurr,
                    xpLeft,
                    currLvl
                })
            }
        }
             

        getXP()
        window.addEventListener('resize', onResize)
        return () => window.removeEventListener('resize', onResize)
    }, [window.innerWidth])

    return (
        <div className="flex flex-col lg:flex-row w-full items-center justify-center gap-5">
            <ResponsiveContainer width={width > 720 ? 300 : 200} height={width > 720 ? 301 : 201}>
                <PieChart>
                    <Pie
                    data={dataBar}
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
                        value={`Current Level: ${userXp?.currLvl}`}
                        position="center"
                        style={{ fontSize: `${width > 720 ? '16px' : '12px'}`, fill: '#cbecff' }}
                    />
                    </Pie>
                </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-col gap-2 lg:items-start items-center justify-center">
                <div className="flex gap-2 items-center">
                    <div className="bg-(--secondary-color) w-5 h-5 rounded-full" />
                    <p>{userXp?.xpCurr} xp in the current level</p>
                </div>
                <div className="flex gap-2 items-center">
                    <div className="w-5 h-5 rounded-full bg-transparent border border-(--secondary-color)" />
                    <p>{userXp?.xpLeft} xp to the next level</p>
                </div>
            </div>
        </div>
        
    );
}