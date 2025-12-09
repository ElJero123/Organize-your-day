import { toast } from "sonner"
import { supabase } from "../../supabase/createClient"
import { getUserId } from "../getOnlyUserId"

export const getUserDataFn = async () => {
    const userId = await getUserId()

    const { data, error } = await supabase.from('profiles').select('*').eq('id', userId).maybeSingle()

    if (error) {
        toast.error('Error on get user')
        return
    }

    return {
        userId,
        username: data.username as string
    }
}