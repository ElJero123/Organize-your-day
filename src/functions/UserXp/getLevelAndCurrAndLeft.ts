import { XP_PER_LEVEL } from "astro:env/client"
import { getUserXp } from "./getUserXp"

export const getLevelAndCurrAndLeft = async () => {
    const userXp = await getUserXp()

    if (userXp) {
        const xpDivided = (userXp / XP_PER_LEVEL) + 1
        const currLvl = Math.floor(xpDivided)
        const xpLeftToNextLvl = Math.round(Math.abs((xpDivided) - (currLvl + 1)) * 100)
        const xpOnCurrLvl = Math.round((xpDivided - currLvl) * 100)

        return { currLvl, xpLeft: xpLeftToNextLvl, xpCurr: xpOnCurrLvl }
    } 
    
    return { currLvl: 1, xpLeft: 100, xpCurr: 0 }
}