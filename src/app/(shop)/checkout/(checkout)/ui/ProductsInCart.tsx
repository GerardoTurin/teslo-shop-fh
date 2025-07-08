"use client";

import { useCartStore } from "@/store";
import { currencyFormat } from "@/utils";
import Image from "next/image";
import { useEffect, useState } from "react";





const ProductsInCart = () => {
    const [loaded, setLoaded] = useState<boolean>(false); // Estado para controlar la carga de la imagen
    const productInCart = useCartStore(state => state.cart);    // Se obtiene el carrito de la tienda
    //const updateProductQuantity = useCartStore(state => state.updateProductQuantity); // Se obtiene la función para actualizar la cantidad del producto
    //const removeProduct = useCartStore(state => state.removeProduct); // Se obtiene la función para eliminar el producto del carrito

    useEffect(() => {
        setLoaded(true);
    }, []);


    if (!loaded) {
        return <div>Loading...</div>; // Mostrar un mensaje de carga mientras se cargan las imágenes
    }


    return (
        <>
            {
                productInCart.map(producto => (
                    <div key={`${producto.slug}-${producto.size}`} className="flex mb-5">
                        <Image
                            src={`/products/${producto.image}`}
                            alt={producto.title}
                            width={100}
                            height={100}
                            style={{
                                width: "100px",
                                height: "100px"
                            }}
                            className="mr-5 rounded"
                        />


                        <div className="flex flex-col">
                            <span className="text-lg font-semibold">
                                {producto.size} - {producto.title} ({producto.quantity} unidades)
                            </span>

                            <p className="font-bold">${currencyFormat( producto.price * producto.quantity) }</p>
                        </div>
                    </div>
                ))
            }
        </>
    )
}

export default ProductsInCart;