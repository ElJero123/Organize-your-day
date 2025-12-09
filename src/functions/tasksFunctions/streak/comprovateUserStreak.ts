import { toast } from "sonner"
import { supabase } from "../../../supabase/createClient"
import { getUserId } from "../../getOnlyUserId"

export const comprovateUserStreak = async () => {
    const userId = await getUserId()

    const { data, error } = await supabase.from('users_streak').select('*').eq('user_id', userId).maybeSingle()

    if (error) {
        toast.error('Error on geting streak' + error.message)
        return
    }

    const restoreDayDaysOfTheYear = new Date(data?.restore_day)
    const currDate = new Date()
    const yesterdarDate = (() => {
        const yesterday = new Date(currDate)
        yesterday.setDate(currDate.getDate() - 1)
        yesterday.setHours(0, 0, 0, 0)

        return yesterday
    })()
    

    if (yesterdarDate > restoreDayDaysOfTheYear) {
        const { error } = await supabase.from('users_streak').update({
            streak_days: 0
        }).eq('user_id', userId)

        if (error) return

        toast.error('Your streak was finalized ):')
    }

    return
}