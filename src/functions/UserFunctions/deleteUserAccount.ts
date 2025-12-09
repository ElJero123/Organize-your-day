import { actions } from "astro:actions"
import { supabase } from "../../supabase/createClient"
import { getUserId } from "../getOnlyUserId"
import { toast } from "sonner"

export const deleteUserAccount = async () => {
    const userId = await getUserId()

    const { error: errorDeletingAccount } = await actions.handleDeleteAccount({ userId: userId! })

    if (errorDeletingAccount) {
        toast.error('It be couldn´t delete your account')
        return
    }
    
    const { error } = await supabase.from('profiles').delete().eq('id', userId)


    if (error) {
        toast.error('It be couldn´t delete your account')
        return
    }

    toast.success('Deleted account successfully')
    window.location.href = '/'
}