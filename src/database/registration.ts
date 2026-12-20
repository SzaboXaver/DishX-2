import {supabase} from "./supabase.ts";

export default async function registration(username: string, email: string, password: string) {
    try {
        const {error} = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: {
                    username
                }
            }
        });
        if(error) throw error;

        return {
            status: 201,
            message: "Account created successfully",
        }

    } catch (error: unknown) {
        if (error instanceof Error) {
            return {
                status: 400,
                error: error.message
            };
        }

        return {
            status: 400,
            error: "An unknown error occurred."
        };
    }
}