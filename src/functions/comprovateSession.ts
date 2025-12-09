import { supabase } from "../supabase/createClient";

export async function comprovateSession () {
    const { data } = await supabase.auth.getUser()

    if (!data.user) return {
        isUser: false
    }

    return {
        isUser: true,
        email: data.user.email
    }
}
