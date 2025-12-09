import { EnvelopeIcon, LockClosedIcon, LockOpenIcon } from "@heroicons/react/24/outline";
import { useRef, useState, type Dispatch, type SetStateAction } from "react";
import { supabase } from "../../supabase/createClient";
import { toast } from "sonner";

export function SignUp() {
    const [showPassword, setShowPassword] = useState(false)
    const [showRepeatPassword, setShowRepeatPassword] = useState(false)

    const emailInp = useRef<HTMLInputElement>(null)
    const passwordInp = useRef<HTMLInputElement>(null)
    const repeatPasswordInp = useRef<HTMLInputElement>(null)

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        if (passwordInp.current?.value !== repeatPasswordInp.current?.value) {
            toast.error("Passwords do not match")
            return
        }

        if (passwordInp.current?.value && passwordInp.current.value.length < 8) {
            toast.error("Password must be at least 8 characters long")
            return
        }

        if (emailInp.current?.value && passwordInp.current?.value && repeatPasswordInp.current?.value) {
            await supabase.auth.signUp({
                email: emailInp.current.value,
                password: passwordInp.current.value
            })

            const { data } = await supabase.from("profiles").select("*").eq("email", emailInp.current.value).single()

            toast.success(`Welcome, ${data?.username || "user"}! Your account has been created, verify your email and sign in`)
        }
    }

    const changePasswordVisibility = (state: boolean, setState: Dispatch<SetStateAction<boolean>>) => {
        setState(!state)
    }

    return (
        <main className="min-h-screen w-full particles-bg text-(--secondary-color) flex flex-col items-center justify-center">
            <form className="z-1" onSubmit={handleSubmit}>
                <div className="h-[525px] w-[300px] md:w-[400px] flex flex-col gap-4 p-6 rounded-2xl 
                    shadow-[0_0px_15px_0_rgba(95,169,208,0.3)] 
                    bg-[#020617]/10 border border-(--secondary-color)/20 relative overflow-hidden">
                    
                    <div className="blur-md absolute inset-0 bg-linear-to-br z-0 from-(--primary-color)/10 to-transparent pointer-events-none"></div>

                    <h2 className="text-center text-3xl font-semibold mb-6 text-(--secondary-color) neon-text-2">Sign up</h2>

                    <div className="flex flex-col w-full justify-center items-center gap-10 z-10">
                        <div className="w-full flex justify-center items-center">
                            <input 
                                type="email" 
                                ref={emailInp}
                                placeholder="Email"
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
                                required
                                ref={passwordInp}
                                className="flex-1 p-3 rounded-lg focus:outline-0 bg-transparent border 
                                border-white/30 focus:border-(--secondary-color) transition-all 
                                duration-200 focus:ring-0 shadow-[0_0px_10px_0_rgba(95,169,208,0.3)]"
                            />
                            <button type="button" onClick={() => changePasswordVisibility(showPassword, setShowPassword)} className="absolute right-10 text-(--secondary-color) ml-2">
                                {!showPassword ?
                                    <LockClosedIcon className="h-5 w-5" />
                                : 
                                    <LockOpenIcon className="h-5 w-5" />
                                }
                            </button>
                        </div>

                        <div className="w-full flex justify-center items-center">
                            <input 
                                type={showRepeatPassword ? "text" : "password"} 
                                placeholder="Repeat password"
                                required
                                ref={repeatPasswordInp}
                                className="flex-1 p-3 rounded-lg focus:outline-0 bg-transparent border 
                                border-white/30 focus:border-(--secondary-color) transition-all 
                                duration-200 focus:ring-0 shadow-[0_0px_10px_0_rgba(95,169,208,0.3)]"
                            />
                            <button type="button" onClick={() => changePasswordVisibility(showRepeatPassword, setShowRepeatPassword)} className="absolute right-10 text-(--secondary-color) ml-2">
                                {!showRepeatPassword ?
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


                        <p className="text-sm -my-5 text-center">You must verify your email after sign-up,
                            check your inbox for the verification link.
                        </p>
                        <p className="text-sm">Have an account? <a href="sign-in" className="underline cursor-pointer">Sign in</a></p>
                    </div>
                        
                </div>
            </form>
        </main>
    )
}