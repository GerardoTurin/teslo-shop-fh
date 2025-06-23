"use client";

import { useCartStore } from "@/store";
import { currencyFormat } from "@/utils";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";



const OrderSummary = () => {
    const router = useRouter();
    const [loaded, setLoaded] = useState<boolean>(false); // Estado para controlar la carga de la imagen

    const { getSummaryInformation } = useCartStore() // Se obtiene la función para obtener la información del resumen del carrito
    const { itemsInCart, subTotal, tax, totalPrice } = getSummaryInformation()  // Se obtiene la información del resumen del carrito



    useEffect(() => {
        setLoaded(true);
    }, []);



    useEffect(() => {
        if ( itemsInCart === 0 && loaded === true ) {
            router.replace('/empty'); // Redirigir a la página de carrito vacío si no hay productos
        }

    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [itemsInCart, loaded]); 




    if (!loaded) {
        return <div>Loading...</div>; // Mostrar un mensaje de carga mientras se cargan las imágenes
    }


    return (
        <div className="grid grid-cols-2">
            <span>Nro. Productos</span>
            <span className="text-right">
                {itemsInCart === 1 ? `${itemsInCart} Producto` : `${itemsInCart} Productos`}
            </span>


            <span>Subtotal</span>
            <span className="text-right">
                {currencyFormat(subTotal)}
            </span>


            <span>Impuestos (15%)</span>
            <span className="text-right">
                {currencyFormat(tax)}
            </span>


            <span className="mt-5 text-2xl">Total:</span>
            <span className="mt-5 text-2xl text-right">
                {currencyFormat(totalPrice)}
            </span>
        </div>
    )
}

export default OrderSummary;