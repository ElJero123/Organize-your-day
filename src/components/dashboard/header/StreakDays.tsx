import { useEffect, useState } from "react"
import type { Streak } from "../../../types/types"
import { setStreakInFront } from "../../../functions/tasksFunctions/streak/setStreakInFront"

export default function StreakDays () {
    const [streak, setStreak] = useState<Streak>({
        streak: 0,
        maxStreak: 0
    })
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const getStreak = async () => {
            await setStreakInFront({ setStreak })
            setLoading(false)
        }

        getStreak()
    }, [])
    
    return (
        <div>
            {   
                loading 
                ? <span className="text-3xl">...</span>
                : <span className="text-3xl">{streak.streak}</span>
            }
        </div>
    )
}