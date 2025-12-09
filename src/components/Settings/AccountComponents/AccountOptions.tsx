import { useState } from "react"
import { logout } from "../../../functions/UserFunctions/logout"
import { XMarkIcon } from "@heroicons/react/24/outline"
import { handleUpdateUsernameFn } from '../../../functions/UserFunctions/updateUsername'
import { deleteUserAccount } from "../../../functions/UserFunctions/deleteUserAccount"

export default function AccountOptions () {
    const [openWarning, setOpenWarning] = useState(false)
    const [changeUsername, setChangeUsername] = useState('')

    const handleSignOut = async () => await logout()
    const handleDeleteAccount = async () => await deleteUserAccount()
    const handleUpdateUsername = async () => await handleUpdateUsernameFn(changeUsername)

    return (
        <section className="flex flex-col gap-5">
            <h1 className="text-4xl underline neon-text">Account options</h1>
            
            <div>
                <h3 className="text-lg neon-text">Sign out</h3>
                <button onClick={() => handleSignOut()} className="w-full sm:w-[300px] py-2 rounded-md bg-red-500 transition-all
                duration-200 hover:bg-transparent outline-1 outline-red-500
                cursor-pointer hover:text-red-500">
                    Sign out
                </button>
            </div>

            <div>
                <h3 className="text-lg neon-text">Delete Account</h3>
                <button onClick={() => setOpenWarning(!openWarning)} className="w-full sm:w-[300px] py-2 rounded-md bg-red-500 transition-all
                duration-200 hover:bg-transparent outline-1 outline-red-500
                cursor-pointer hover:text-red-500">
                    Delete
                </button>
            </div>

            {
                openWarning && <div className="animate-fade-in flex justify-center items-center fixed z-10 w-screen h-screen top-0 left-0 bg-black/50">
                    <div className="z-15 h-[400px] w-[300px] md:w-[400px] flex flex-col gap-4 p-6 rounded-2xl 
                    bg-[#020617]/50 text-white border border-(--secondary-color)/20 relative overflow-hidden">
                        <div className="w-full flex justify-end animate-fade-in">
                            <button onClick={() => setOpenWarning(!openWarning)}>
                                <XMarkIcon className="w-7 h-7 text-red-500"/>
                            </button>
                        </div>

                        <div>
                            <h3 className="text-3xl neon-text-danger text-red-500">Are you secure you want to delete your account?</h3>
                            <p className="text-xl mt-5 text-red-500">This action will remove <span className="underline font-bold"> permantly</span> your tasks, xp, and streak</p>
                            <p className="text-lg mt-4 text-red-500">This action cannot be undone</p>

                            <button onClick={() => handleDeleteAccount()} className="w-full 
                            py-3 rounded-md bg-red-500 transition-all
                            duration-200 mt-4 hover:bg-transparent outline-1 outline-red-500
                            cursor-pointer hover:text-red-500">
                                Delete Account
                            </button>
                        </div>
                    </div>
                </div>
            }

            <div>
                <h3 className="text-lg neon-text">Change username</h3>
                <form 
                    className="flex flex-col md:flex-row items-center gap-2"
                    onSubmit={async (e) => {
                        e.preventDefault()
                        await handleUpdateUsername()
                    }}
                >
                    <input 
                        type="text" 
                        onChange={(e) => setChangeUsername(e.target.value)}
                        placeholder="Change your name"
                        className="w-full sm:w-[90%] md:w-[70%] lg:w-[700px] p-3 rounded-lg focus:outline-0 bg-transparent border 
                        border-white/30 focus:border-(--secondary-color) transition-all duration-200 
                        focus:ring-0 shadow-[0_0px_10px_0_rgba(95,169,208,0.3)]"
                    />
                    <button 
                        className="
                            relative
                            z-1
                            flex justify-center items-center
                            p-3 w-[150px] rounded-lg
                            bg-(--primary-color)/10
                            border border-(--secondary-color)/30
                            backdrop-blur-md
                            shadow-[0_5px_10px_0_rgba(95,169,208,0.3)]
                            text-(--secondary-color) font-semibold
                            transition-all duration-300 ease-in-out
                            hover:scale-105
                        "
                        type="submit">
                            Change
                    </button>
                </form>
                
            </div>
        </section>
    )
}