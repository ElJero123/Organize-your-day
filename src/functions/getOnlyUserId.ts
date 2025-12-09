import { supabase } from "../supabase/createClient"

export const getUserId = async () => {
    const session = await supabase.auth.getUser()

    return session.data.user?.id
}