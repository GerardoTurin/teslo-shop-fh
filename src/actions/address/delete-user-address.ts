/* eslint-disable @typescript-eslint/no-unused-vars */
"use server";
import prisma from "@/lib/prisma";



export const deleteUserAddress = async (userId: string) => {

    try {
        const deletedAddress = await prisma.userAddress.delete({
            where: {
                userId: userId
            }
        });

        return {
            success: true,
            message: "Dirección del usuario eliminada exitosamente",
        };

    } catch (error) {
        console.error(error);

        return {
            success: false,
            message: "* Error al eliminar la dirección del usuario"
        };
    }
}