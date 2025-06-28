/* eslint-disable @typescript-eslint/no-unused-vars */
import NextAuth, { NextAuthConfig } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { z } from 'zod';
import prisma from "./lib/prisma";
import bcrypt from "bcryptjs";

export const authConfig: NextAuthConfig = {
    providers: [
        Credentials({
            async authorize(credentials) {
                const parsedCredentials = z
                    .object({ email: z.string().email(), password: z.string().min(6) })
                    .safeParse(credentials);

                if (!parsedCredentials.success) return null;

                const { email, password } = parsedCredentials.data;

                // Buscar el correo
                const user = await prisma.user.findUnique({ where: { email: email.toLowerCase() } });
                if (!user) return null;


                // Verificar la contraseña
                if (!bcrypt.compareSync(password, user.password)) return null;


                // Retornar el usuario
                const { password: _, ...rest } = user;  // Excluir la contraseña del objeto de usuario.
                //console.log("Usuario autenticado:", rest);

                return rest;
            },
        }),
    ],
    pages: {
        signIn: "/auth/login",
        newUser: "/auth/new-account",
        //error: "/auth/error",
    },
    callbacks: {
        authorized({ auth, request: { nextUrl } }) {

            console.log({ auth });

            /*  const isLoggedIn = !!auth?.user;
             const isOnDashboard = nextUrl.pathname.startsWith('/dashboard');
             if (isOnDashboard) {
                 if (isLoggedIn) return true;
                 return false; // Redirect unauthenticated users to login page
             } else if (isLoggedIn) {
                 return Response.redirect(new URL('/dashboard', nextUrl));
             } */
            return !!auth?.user;
        },
        jwt: async ({ token, user }) => {
            if (user) {
                token.data = user;
            }


            return token;
        },
        session: async ({ session, token, user }) => {

            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            session.user = token.data as any; // Asignar el usuario al objeto de sesión

            return session;
        },
    },
};


export const { handlers, auth, signIn, signOut } = NextAuth(authConfig)