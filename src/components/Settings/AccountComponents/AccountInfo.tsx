import { useEffect, useState } from "react"
import type { User } from "../../../types/types"
import { getUserDataFn } from "../../../functions/UserFunctions/getUserData"

export default function AccountInfo () {
    const [user, setUser] = useState<User>()
    
    useEffect(() => {
        const getUser = async () => {
            const user = await getUserDataFn()

            if (user) {
                setUser({
                    ...user,
                    userId: user.userId!
                })
            }
        }

        getUser()
    }, [])

    return (
        <section className="flex flex-col gap-3">
            <div>
                <h3 className="neon-text text-lg">User id</h3>
                <p>{user?.userId}</p>
            </div>
            <div>
                <h3 className="neon-text text-lg">Username</h3>
                <p>{user?.username}</p>
            </div>
        </section>
    ) 
}