import { useEffect, useState } from "react";

const texts = [
    "Welcome to your Dashboard!",
    "Manage your tasks efficiently!",
    "Stay organized and productive!",
    "Track your progress seamlessly!"
]

export function AnimateText() {
    const [index, setIndex] = useState(0)
    const [showText, setShowText] = useState(true)

    useEffect(() => {
        const intervalText = setInterval(() => {
            setShowText(false)

            setTimeout(() => {
                setIndex((prevIndex) => (prevIndex + 1) % texts.length)
                setShowText(true)
            }, 500)
        }, 5000)

        return () => clearInterval(intervalText)
    }, [texts.length])

    return (
        <h1 className={`text-5xl transition-opacity ${showText ? 'opacity-100' : 'opacity-0'} duration-500 text-center z-1 neon-text-2 w-full`}>{texts[index]}</h1>
    )
}