import { toast } from "sonner"
import { supabase } from "../../../supabase/createClient"
import { getUserId } from "../../getOnlyUserId"

export const getStreakFn = async () => {
    const userId = await getUserId()

    const { data, error } = await supabase.from('users_streak').select('*').eq('user_id', userId).maybeSingle()

    if (error) {
        toast.error('Error on geting streak' + error.message)
        return
    }

    return {
        streak: data.streak_days,
        maxStreak: data.max_streak,
        restore_streak: data.restore_day
    }
}