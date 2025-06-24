/* eslint-disable @typescript-eslint/no-unused-vars */
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { z } from 'zod';
import prisma from "./lib/prisma";
import bcrypt from "bcryptjs";

export const { handlers, auth, signIn, signOut } = NextAuth({
    providers: [
        Credentials({
            async authorize(credentials) {
                const parsedCredentials = z
                    .object({ email: z.string().email(), password: z.string().min(6) })
                    .safeParse(credentials);

                    if (!parsedCredentials.success)  return null;

                    const { email, password } = parsedCredentials.data;


                    // Buscar el correo
                    const user = await prisma.user.findUnique({where: { email: email.toLowerCase() }});
                    if (!user) return null; 


                    // Verificar la contraseña
                    if ( !bcrypt.compareSync(password, user.password) ) return null;

                    
                    // Retornar el usuario
                    const { password: _, ...rest } = user;  // Excluir la contraseña del objeto de usuario.
                    console.log("Usuario autenticado:", rest);

                    return rest;
            },
        }),
    ],
    pages: {
        signIn: "/auth/login",
        newUser: "/auth/new-account",
        //error: "/auth/error",
    }
});


