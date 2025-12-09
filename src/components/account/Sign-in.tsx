import { EnvelopeIcon, LockClosedIcon, LockOpenIcon } from "@heroicons/react/24/outline"
import { useRef, useState } from "react"
import { supabase } from "../../supabase/createClient"
import { toast } from "sonner"

export function SignIn() {
    const [showPassword, setShowPassword] = useState(false)
    const emailInp = useRef<HTMLInputElement>(null)
    const passwordInp = useRef<HTMLInputElement>(null)

    const changePasswordVisibility = () => {
        setShowPassword(!showPassword)
    }

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        if (emailInp.current?.value && passwordInp.current?.value) {
            const { error } = await supabase.auth.signInWithPassword({
                email: emailInp.current.value,
                password: passwordInp.current.value
            })

            if (error) {
                toast.error("Error signing in: " + error.message)
                return
            }

            location.href = "/dashboard"            
        }
    }

    return (
        <main className="min-h-screen w-full particles-bg text-(--secondary-color) flex flex-col items-center justify-center">
            <form className="z-1" onSubmit={handleSubmit}>
                <div className="h-[400px] w-[300px] md:w-[400px] flex flex-col gap-4 p-6 rounded-2xl 
                    shadow-[0_0px_15px_0_rgba(95,169,208,0.3)] 
                    bg-[#020617]/10 border border-(--secondary-color)/20 relative overflow-hidden">
                    
                    <div className="blur-md absolute inset-0 bg-linear-to-br z-0 from-(--primary-color)/10 to-transparent pointer-events-none"></div>

                    <h2 className="text-center text-3xl font-semibold mb-6 text-(--secondary-color) neon-text-2">Sign in</h2>

                    <div className="flex flex-col w-full justify-center items-center gap-10 z-10">
                        <div className="w-full flex justify-center items-center">
                            <input 
                                type="email" 
                                placeholder="Email"
                                ref={emailInp}
                                required
                                className="flex-1 p-3 rounded-lg focus:outline-0 bg-transparent border 
                                border-white/30 focus:border-(--secondary-color) transition-all duration-200 
                                focus:ring-0 shadow-[0_0px_10px_0_rgba(95,169,208,0.3)]"
                            />
                            <EnvelopeIcon className="absolute right-10 h-5 w-5 ml-2 text-(--secondary-color)" />
                        </div>

                        <div className="w-full flex justify-center items-center">
                            <input 
                                type={showPassword ? "text" : "password"}
                                placeholder="Password"
                                ref={passwordInp}
                                required
                                className="flex-1 p-3 rounded-lg focus:outline-0 bg-transparent border 
                                border-white/30 focus:border-(--secondary-color) transition-all 
                                duration-200 focus:ring-0 shadow-[0_0px_10px_0_rgba(95,169,208,0.3)]"
                            />
                            <button type="button" onClick={() => changePasswordVisibility()} className="cursor-pointer absolute right-10 text-(--secondary-color) ml-2">
                                {!showPassword ?
                                    <LockClosedIcon className="h-5 w-5" />
                                : 
                                    <LockOpenIcon className="h-5 w-5" />
                                }
                            </button>
                        </div>
                        
                        <button 
                            className="
                                pt-1
                                relative
                                z-1
                                px-5 py-2 w-[150px] rounded-lg
                                bg-(--primary-color)/10
                                border border-(--secondary-color)/30
                                backdrop-blur-md
                                shadow-[0_5px_10px_0_rgba(95,169,208,0.3)]
                                text-(--secondary-color) font-semibold
                                transition-all duration-300 ease-in-out
                                hover:scale-105 
                            "
                            type="submit">
                                Sign in
                        </button>

                        <p className="text-sm">Don't have an account? <a href="sign-up" className="underline cursor-pointer">Sign up</a></p>
                    </div>
                        
                </div>
            </form>
        </main>
    )
}