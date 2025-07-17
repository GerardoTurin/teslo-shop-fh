"use server";

import { AddressP } from "@/interfaces";
import prisma from "@/lib/prisma";




export const setUserAddress = async (address: AddressP, userId: string) => {

    try {
        const saveAddress = await createOrReplaceAddress(address, userId);

        return {
            success: true,
            message: "Dirección del usuario establecida exitosamente",
            address: saveAddress
        }

    } catch (error) {
        console.error(error);

        return {
            success: false,
            message: "* Error al establecer la dirección del usuario"
        }
    }
};






const createOrReplaceAddress = async (address: AddressP, userId: string) => {

    try {

        const storedAddress = await prisma.userAddress.findUnique({
            where: {
                userId: userId
            }
        });



        const addressToSave = {
            userId: userId,
            firstName: address.firstName,
            lastName: address.lastName,
            address: address.address,
            address2: address.address2 || "",
            postalCode: address.postalCode,
            countryId: address.country,
            phone: address.phone,
            city: address.city || "",
        }



        if (!storedAddress) {
            // Si no existe una dirección, crea una nueva
            const newAddress = await prisma.userAddress.create({
                data: addressToSave
            });

            return newAddress;
        }



        // Si ya existe una dirección, actualízala
        const updatedAddress = await prisma.userAddress.update({
            where: {
                userId: userId
            },
            data: addressToSave
        });
        
        return updatedAddress;


    } catch (error) {
        console.error(error);
        throw new Error("Error al crear o reemplazar la dirección del usuario");
    }

}