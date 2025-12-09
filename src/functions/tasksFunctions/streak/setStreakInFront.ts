import type { Dispatch, SetStateAction } from "react"
import { getStreakFn } from "./getStreak"
import type { Streak } from "../../../types/types"

export const setStreakInFront = async ({ setStreak }: { setStreak: Dispatch<SetStateAction<Streak>>}) => {
    const streakObj = await getStreakFn()

    if (streakObj) {
        setStreak(streakObj)
    }
}