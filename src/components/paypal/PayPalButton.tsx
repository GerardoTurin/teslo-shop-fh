"use client";

import { setTransactionId } from "@/actions";
import { PayPalButtons, PayPalButtonsComponentProps, usePayPalScriptReducer } from "@paypal/react-paypal-js";



interface Props {
    orderId: string;
    amount: number;
}




const PayPalButton = ({ amount, orderId }: Props) => {
    const [{ isPending }] = usePayPalScriptReducer();

    const roundedAmount = Math.round(amount * 100) / 100;   // Redondea a dos decimales.


    if (isPending) {
        return (
            <div className="animate-pulse">
                <div className="h-8 bg-gray-300 rounded" />
            </div>
        )
    }



    const createOrder: PayPalButtonsComponentProps["createOrder"] = async ( data, actions ) => {
        try {
            const transactionId = await actions.order.create({
                purchase_units: [{
                    amount: {
                        value: roundedAmount.toString(),
                        currency_code: "USD"
                    }
                }],
                intent: "CAPTURE"
            });


            const resp = await setTransactionId(orderId, transactionId);

            if (!resp.success) {
                throw new Error('Error al colocar la orden');
            }


            console.log({transactionId});
            return transactionId; // Retorna el ID de la transacción para completar el pago

        } catch (error) {
            console.error(error);
            throw error;
        }
    };




    return (
        <PayPalButtons
            style={{ layout: "horizontal" }}
            createOrder={createOrder}
            //onApprove={ }
        />
    )
}

export default PayPalButton;