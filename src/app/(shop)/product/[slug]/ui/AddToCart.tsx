"use client";


import { QuantitySelector, SizeSelector } from "@/components";
import { CartProduct, Product, Size } from "@/interfaces";
import { useCartStore } from "@/store";
import { useState } from "react";


interface Props {
    product: Product
}



const AddToCart = ({ product }: Props) => {
    const addProductToCart = useCartStore((state) => state.addProductToCart); // Importa la función para agregar productos al carrito


    const [size, setSize] = useState<Size | undefined>();
    const [quantity, setQuantity] = useState<number>(1);
    const [posted, setPosted] = useState<boolean>(false);

    const addToCart = () => {
        setPosted(true);

        if (!size) return;

        /* console.log("Producto agregado al carrito:", {
            product,
            size,
            quantity
        }); */

        const cartProduct: CartProduct = {
            id: product.id,
            slug: product.slug,
            title: product.title,
            price: product.price,
            quantity: quantity,
            size: size,
            image: product.images[0]
        };


        // Implementar addToCart en el store
        addProductToCart(cartProduct); // Llama a la función para agregar el producto al carrito
        
        setPosted(false); // Resetea el estado de posted para mostrar el mensaje nuevamente si se agrega otro producto
        setQuantity(1); // Resetea la cantidad a 1
        setSize(undefined); // Resetea la talla seleccionada

    };

    return (
        <>
            {
                posted && !size && (
                    <span className="text-red-500 mt-2 fade-in">
                        Producto agregado al carrito exitosamente.
                    </span>
                )
            }



            {/* Selector Talla */}
                <SizeSelector
                    selectedSize={size} // Assuming the first size is selected by default
                    availableSizes={product.sizes}
                    onSizeChange={setSize}
                />

                {/* Selector Cantidad */}
                <QuantitySelector
                    quantity={quantity} // Assuming 1 is the default selected quantity
                    onQuantityChange={setQuantity}
                />



                {/* Boton */}
                <button 
                    className="btn-primary my-5"
                    onClick={addToCart}
                >
                    Agregar al carrito
                </button>
        </>
    )
}

export default AddToCart;