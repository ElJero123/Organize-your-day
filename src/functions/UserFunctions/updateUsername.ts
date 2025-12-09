import confetti from "canvas-confetti"
import { supabase } from "../../supabase/createClient"
import { getUserDataFn } from "./getUserData"
import { toast } from "sonner"

export const handleUpdateUsernameFn = async (username: string) => {
    const userData = await getUserDataFn()
    
    if (!username || username.length < 3) {
        toast.error('Username must have 3 letters or more')
        return
    }

    if (username === userData?.username) {
        toast.error('New username cannot be the same username current')
        return
    }

    const { error } = await supabase.from('profiles').update({ username }).eq('id', userData?.userId)

    if (error) {
        toast.error('Error on update username')
        return
    }

    toast.success('Updated name successfully')
    confetti()
    return
}