"use client";

import { placeOrder } from "@/actions";
import { useAddressStore, useCartStore } from "@/store";
import { currencyFormat } from "@/utils";
import clsx from "clsx";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const PlaceOrder = () => {


    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState<string>('');
    const [isPlaicingOrder, setIsPlacingOrder] = useState(false);

    const address = useAddressStore((state) => state.address);

    const cart = useCartStore((state) => state.cart); // Se obtiene el carrito actual
    const clearCart = useCartStore((state) => state.clearCart); // Se obtiene el carrito actual

    const { getSummaryInformation } = useCartStore() // Se obtiene la función para obtener la información del resumen del carrito
    const { itemsInCart, subTotal, tax, totalPrice } = getSummaryInformation()  // Se obtiene la información del resumen del carrito

    useEffect(() => {
        setIsLoading(true);
    }, []);



    const onPlaceOrder = async () => {
        setIsPlacingOrder(true);
        
        const productsToOrder = cart.map((product) => ({
            productId: product.id,
            quantity: product.quantity,
            size: product.size,
        }));
        

        // Server action para colocar la orden
        const resp = await placeOrder(productsToOrder, address);


        if (!resp.success) {
            setIsPlacingOrder(false);
            setErrorMessage(resp.errorMessage || 'Error al colocar la orden');
            return;
        }

        // Si la orden se coloca correctamente, se puede redirigir a la página de órdenes
        setIsPlacingOrder(false);
        clearCart(); // Limpia el carrito después de colocar la orden
        router.replace(`/orders/${resp.order?.id}`); // Redirige a la página de órdenes con el ID de la orden
    };





    if (!isLoading) {
        return (
            <div className="flex justify-center items-center h-[400px]">
                <span className="text-2xl">Cargando...</span>
            </div>
        );
    }

    return (
        <div className=" bg-white rounded-xl shadow-xl p-7">

            <h2 className="text-2xl mb-2 font-bold">
                Direccion de Entrega
            </h2>

            <div className="mb-10">
                <p className="text-lg font-semibold">
                    {address.firstName} {address.lastName}
                </p>
                <p className="text-gray-600">
                    {address.address} {address.address2 ? `, ${address.address2}` : ''}
                </p>
                <p className="text-gray-600">
                    {address.city}
                </p>
                <p className="text-gray-600">
                    {address.postalCode}
                </p>
                <p className="text-gray-600">
                    {address.phone}
                </p>
            </div>

            {/* Divider */}
            <div className=" w-full h-0.5 rounded bg-gray-200 mb-10" />



            <h2 className="text-2xl mb-2">
                Resumen de Orden
            </h2>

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



            <div className="mt-5 mb-2 w-full">

                <p className="mb-5">
                    {/* Disclaimer */}
                    <span className="text-xs">
                        Al hacer clic en &quot;Colocar Orden&quot;, aceptas nuestros
                        <Link href="/#" className="underline ml-1">
                            Terminos y Condiciones
                        </Link>
                    </span>
                </p>


                <p className="text-red-500 mb-3">
                    {errorMessage && errorMessage}
                </p>


                <button
                    //href="/orders/123"
                    onClick={onPlaceOrder}
                    className={
                        clsx(
                            !isPlaicingOrder ? 'btn-primary' : 'btn-disabled',
                        )
                    }
                >
                    Colocar Orden
                </button>
            </div>



        </div>
    )
}

export default PlaceOrder;