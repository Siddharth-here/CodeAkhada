"use server"
import { db } from "@/src/prisma/db";
import { currentUser } from "@clerk/nextjs/server";
import { id } from "date-fns/locale";

export const onBoardUser = async () => {
    try {
        const user = await currentUser()
        if (!user) {
            return { success: false, error: "No authenticated user found" }
        }

        const { id, firstName, lastName, emailAddresses } = user
        const email = emailAddresses[0]?.emailAddress
        if (!email) {
            return { success: false, error: "No email found" }
        }

        const data = {
            clerkId: id,
            firstName: firstName ?? null,
            lastName: lastName ?? null,
            email,
        }

        // upsert by clerkId - v8 syntax
        const newUser = await db.orm.public.User.upsert({
            create: data,
            update: {
                firstName: data.firstName,
                lastName: data.lastName,
                email: data.email,
            },
            conflictOn: { clerkId: id },
        })

        return { success: true, user: newUser }
    } catch (error) {
        console.error(error)
        return { success: false, error: "Failed to onboard user" }
    }
}

export const currentUserRole = async () => {
    try {
        const user = await currentUser()
        if (!user) {
            return { success: false, error: "No authenticated user found" }
        }
        const { id } = user
        const userRow = await db.orm.public.User
            .where({ clerkId: id })
            .select("role")
            .first()

        return userRow?.role

    } catch (error) {
        console.error(error)
    }
}

// export const getCurrentUserData = async()=>{
//     try {
//         const user = await currentUser()
//          if (!user) {
//             return { success: false, error: "No authenticated user found" }
//         }
//         const data = await db.orm.public.User
//         .where({clerkId: id})
//         .include
//     } catch (error) {
        
//     }
// }