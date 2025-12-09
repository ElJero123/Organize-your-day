import { toast } from "sonner"
import { supabase } from "../../supabase/createClient"

export const logout = async () => {
    const { error } = await supabase.auth.signOut()

    if (error) {
        toast.error('Error on sign out' + error.message)
        return
    }

    toast.success('Sign out completed')
    window.location.href = '/'
}