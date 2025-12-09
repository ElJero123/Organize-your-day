import { supabase } from "../../../supabase/createClient"
import { getUserId } from "../../getOnlyUserId"

export const updateUserStreak = async () => {
    const userId = await getUserId()

    const { data, error } = await supabase.from('users_streak').select('restore_day').eq('user_id', userId).maybeSingle()
    
    if (error) {
        console.error('it was couldn´t be update streak' + error.message)
        return
    }

    const restoreDayDaysOfTheYear = new Date(data?.restore_day)
    const currDate = new Date()

    if (restoreDayDaysOfTheYear.toDateString() !== currDate.toDateString()) {
        const { error } = await supabase.rpc('sum_streak_day')

        if (error) {
            console.error('it was couldn´t be update streak' + error.message)
            return
        }

        const { data, error: errorOnGetStreak } = await supabase.from('users_streak').select('*').eq('user_id', userId).maybeSingle()

        if (errorOnGetStreak) return
        
        if (data?.max_streak < data.streak_days) {
            const { error } = await supabase.rpc('sum_max_streak_day')

            if (error) {
                console.error('it was couldn´t be update streak' + error.message)
                return
            }
        }
    }

    const { error: errorOnUpdateRestoreDay } = await supabase.from('users_streak').update({
        restore_day: new Date()
    }).eq('user_id', userId).select().maybeSingle()

    if (errorOnUpdateRestoreDay) {
        console.error('it was couldn´t be update streak' + errorOnUpdateRestoreDay.message)
        return
    }
}