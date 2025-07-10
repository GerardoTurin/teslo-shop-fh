"use server";

import prisma from "@/lib/prisma";




export const setTransactionId = async ( orderId: string , transactionId: string ) => {


    try {
        const order = await prisma.order.update({
            where: { id: orderId },
            data: {
                transactionId: transactionId,
                isPaid: true,
                paidAt: new Date()
            }
        });

        if (!order) {
            return {
                success: false,
                message: `Orden ${ orderId } no encontrada`
            };
        }
        

        return {
            success: true,
        }

    } catch (error) {
        console.log(error);
        return {
            success: false,
            message: 'Error al establecer el ID de transacción'
        };

    }

}