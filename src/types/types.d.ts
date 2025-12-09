import type { PostgrestError } from "@supabase/supabase-js"

export type Step = {
    numberStep: number
    stepContent: string | null
}

export type TasksClient = {
    task_name: string
    task_steps: string[]
    task_id: string
    is_completed: boolean
    created_at: string
}

export type TasksWithAllInfo = {
    task_name: string
    task_steps: {
        stepContent: string,
        is_completed: boolean
    }[]
    task_id: string
    is_completed: boolean
    created_at: string
    have_steps: boolean
    is_opened: boolean
}

export type TaskNameForUpdate = {
    indexTask: number
    nameTask: string
    isUpdating: boolean
}

export type StepNameForUpdate = {
    indexTask: number
    indexStep: number
    nameStep: string
    isCompleted: boolean
    isUpdating: boolean
}

export type Streak = {
    streak: number,
    maxStreak: number
}

export type User = {
    userId: string,
    username: string
}