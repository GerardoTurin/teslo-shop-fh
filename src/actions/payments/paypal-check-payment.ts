"use server";

import { PayPalOrderStatusResponse } from "@/interfaces";
import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export const paypalCheckPayment = async (transactionId: string) => {
    const authToken = await getPayPalBearerToken();

    if (!authToken) {
        return {
            success: false,
            message: "No se pudo obtener el token de autenticación de PayPal"
        };
    }

    const resp = await verifyPayPalPayment(transactionId, authToken);

    if (!resp) {
        return {
            success: false,
            message: "No se pudo verificar el pago de PayPal"
        };
    }

    const { status, purchase_units } = resp;
    const { invoice_id: orderId } = purchase_units[0];

    if (status !== "COMPLETED") {
        return {
            success: false,
            message: `El pago no se completó, estado: ${status}`
        };
    }


    try {
        await prisma.order.update({
            where: { id: orderId },
            data: {
                isPaid: true,
                paidAt: new Date()
            }
        });


        //TODO: Revalidar un path
        revalidatePath(`/orders/${orderId}`);

        return {
            success: true,
            message: "Pago verificado y orden actualizada correctamente"
        };


    } catch (error) {
        console.error(error);

        return {            
            success: false,
            message: 'Error al actualizar la orden'
        }
    }

    console.log({status, purchase_units });
};



const getPayPalBearerToken = async (): Promise<string | null> => {

    const PAYPAL_CLIENT_ID = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID;
    const PAYPAL_SECRET = process.env.PAYPAL_SECRET;

    const oauth2Url = process.env.PAYPAL_OAUTH_URL || "https://api-m.sandbox.paypal.com/v1/oauth2/token";

    const base64Token = Buffer.from(
        `${PAYPAL_CLIENT_ID}:${PAYPAL_SECRET}`,
        'utf-8'
    ).toString('base64');


    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/x-www-form-urlencoded");
    myHeaders.append("Authorization", `Basic ${base64Token}`);

    const urlencoded = new URLSearchParams();
    urlencoded.append("grant_type", "client_credentials");

    const requestOptions = {
        method: "POST",
        headers: myHeaders,
        body: urlencoded,
    };



    try {
        const resp = await fetch(oauth2Url,  {
            ...requestOptions,
            cache: "no-store"
        })
            .then(res => res.json());

        return resp.access_token;


    } catch (error) {
        console.error(error);
        return null;
    }
};





const verifyPayPalPayment = async (transactionId: string, bearerToken: string): Promise<PayPalOrderStatusResponse | null> => {
    const paypalOrderUrl = `${process.env.PAYPAL_ORDER_URL || "https://api-m.sandbox.paypal.com/v2/checkout/orders"}/${transactionId}`;

    const myHeaders = new Headers();
    myHeaders.append("Authorization", `Bearer ${bearerToken}`);

    const requestOptions = {
        method: "GET",
        headers: myHeaders,
    };




    try {
        
        const resp = await fetch(paypalOrderUrl, {
            ...requestOptions,
            cache: "no-store"
        })
            .then(res => res.json());

        return resp;
    } catch (error) {
        console.error(error);

        return null;
    }
};