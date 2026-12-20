import {supabase} from "./supabase.ts";

export default async function login(email: string, password: string) {
    try {
        const {error} = await supabase.auth.signInWithPassword({
            email,
            password,
        });
        if(error) return error;
        return {status: 200};
    } catch(error: unknown) {
        if(error instanceof Error) {
            return {
                status: 400,
                message: error.message
            }
        }

        return {
            status: 400,
            message: "An unknown error occurred."
        }

    }
}