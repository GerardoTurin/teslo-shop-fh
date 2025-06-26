"use server";

import { signIn } from '@/auth.config';
// import { sleep } from '@/utils';
//import { AuthError } from 'next-auth';


export async function authenticate(
    prevState: string | undefined,
    formData: FormData,
) {
    try {

        //console.log("FormData Recibido:", Object.fromEntries(formData.entries()));
        await signIn('credentials', {
            ...Object.fromEntries(formData.entries()),
            redirect: false, // Evita redirección automática
        });


        return "Success"; // Retorna un mensaje de éxito si la autenticación es exitosa

    } catch (error) {
        
        // si el error es una instancia de AuthError, se muestra el mensaje de error
        if (error instanceof Error) {
            return "CredentialsSignin";
        }

        return "UnknownError"; // Retorna un mensaje de error desconocido si ocurre un error
    }
}