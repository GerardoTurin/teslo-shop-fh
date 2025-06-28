"use server";

import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";

export const registerUser = async ( name: string, email: string, password: string ) => {
    
    try {
        
        const user = await prisma.user.create({
            data: {
                name: name,
                email: email.toLowerCase(), // Ensure email is stored in lowercase
                password: bcrypt.hashSync(password, 10), // Hashing the password before saving
            },
            select: {
                id: true,
                name: true,
                email: true,
            }
        });

        return{
            success: true,
            message: "User Registrado exitosamente",
            user: user
        }


    } catch (error) {
        console.error(error);

        return {
            success: false,
            message: "* Error al Registrar el Usuario"
        };
        
    }
}