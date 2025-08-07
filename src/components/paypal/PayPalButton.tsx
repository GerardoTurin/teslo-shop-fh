"use client";

import { paypalCheckPayment, setTransactionId } from "@/actions";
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
                    invoice_id: orderId,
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

            return transactionId; // Retorna el ID de la transacción para completar el pago

        } catch (error) {
            console.error(error);
            throw error;
        }
    };



    const onApprove: PayPalButtonsComponentProps["onApprove"] = async (data, actions) => {
        const details = await actions.order?.capture();
        if (!details?.id) return;

        await paypalCheckPayment(details.id);
    }



    return (
        <div className="relative z-0">
            <PayPalButtons
                style={{ layout: "horizontal" }}
                createOrder={createOrder}
                onApprove={ onApprove }
            />
        </div>
    )
}

export default PayPalButton;