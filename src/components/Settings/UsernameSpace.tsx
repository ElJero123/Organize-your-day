import { UserCircleIcon } from "@heroicons/react/24/outline";
import { getUserDataFn } from "../../functions/UserFunctions/getUserData";
import { useState, useEffect } from 'react'

export default function UsernameSpace () {
    const [username, setUsername] = useState('')

    useEffect(() => {
        const getUsername = async () => {
            const userData = await getUserDataFn()

            setUsername(userData?.username!)
        }

        getUsername()
    }, [])

    return (
        <div id="container-user" className="flex gap-2 w-full items-center">
            <UserCircleIcon className="w-7 h-7 text-(--secondary-color)" />
            <p id="username" className="w-1/2 wrap-break-word">{
                !username ? '...' : username
            }</p>
        </div>
    )
}