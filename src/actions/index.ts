import { createClient } from "@supabase/supabase-js"
import { defineAction } from "astro:actions"
import { z } from "astro:content"
import { SUPABASE_ROLE_KEY_SERVER, SUPABASE_URL_SERVER } from "astro:env/server"

const sbAdmin = createClient(SUPABASE_URL_SERVER, SUPABASE_ROLE_KEY_SERVER)

export const server = {
    handleDeleteAccount: defineAction({
        input: z.object({
            userId: z.string().uuid()
        }),
        handler: async ({ userId }) => {
            const { error } = await sbAdmin.auth.admin.deleteUser(userId)

            if (error) throw new Error(error.message)

            return
        }
    })
}