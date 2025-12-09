import { toast } from "sonner"
import { supabase } from "../../supabase/createClient"
import { getUserId } from "../getOnlyUserId"

export const getUserXp = async () => {
    const userId = await getUserId()

    const { data, error } = await supabase.from('users_exp').select('exp').eq('user_id', userId).maybeSingle()

    if (error) {
        toast.error('Error obtaining your exp' + error.message)
        return
    }

    return data?.exp as number
}