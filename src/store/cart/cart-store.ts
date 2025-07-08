import { CartProduct } from "@/interfaces";
import { create } from "zustand";
import { persist } from "zustand/middleware";


interface State {
    cart: CartProduct[];

    getTotalItems: () => number;
    getSummaryInformation: () =>  {
        subTotal: number;
        tax: number;
        totalPrice: number;
        itemsInCart: number;
    };

    addProductToCart: (product: CartProduct) => void;
    updateProductQuantity: ( product: CartProduct, quantity: number ) => void;
    removeProduct: ( product: CartProduct ) => void;

    clearCart: () => void;

}


export const useCartStore = create<State>()(

    persist(
        (set, get) => ({
            cart: [],


            // Métodos
            getTotalItems: () => {
                const { cart } = get();  // Obtiene el estado actual del carrito
                return cart.reduce((total, item) => total + item.quantity, 0); // Suma las cantidades de todos los productos en el carrito
            },
            getSummaryInformation: () => {
                const { cart } = get();  // Obtiene el estado actual del carrito
                
                const subTotal = cart.reduce((total, product) => total + (product.price * product.quantity), 0); // Calcula el precio total sumando el precio de cada producto multiplicado por su cantidad
                const tax = subTotal * 0.15; // Calcula el impuesto (15% del subtotal)
                const totalPrice = subTotal + tax; // Calcula el precio total sumando el
                
                const itemsInCart = cart.reduce((total, item) => total + item.quantity, 0); // Suma las cantidades de todos los productos en el carrito

                return {
                    subTotal,
                    tax,
                    totalPrice,
                    itemsInCart
                };
            },




            addProductToCart: (product: CartProduct) => {
                const { cart } = get();  // Obtiene el estado actual del carrito

                //1- Verifica si el producto ya está en el carrito con la talla seleccionada.
                const existingProductCart = cart.some(
                    (item) => item.id === product.id && item.size === product.size
                );

                if (!existingProductCart) {
                    // Si no está, lo agrega al carrito.
                    set({ cart: [...cart, product] }); // Actualiza el estado del carrito
                    return;
                }



                //2- Si ya está, actualiza la cantidad del producto en el carrito.
                const updatedCartProducts = cart.map((item) => {
                    if (item.id === product.id && item.size === product.size) {
                        // Si el producto ya está en el carrito, actualiza la cantidad
                        return { ...item, quantity: item.quantity + product.quantity }; // Actualiza la cantidad del producto
                    }
                    return item; // Retorna el producto sin cambios si no coincide
                });

                // Actualiza el estado del carrito con los productos actualizados
                set({ cart: updatedCartProducts });
            },            
            updateProductQuantity: (product: CartProduct, quantity: number) => {
                const { cart } = get();  // Obtiene el estado actual del carrito

                // Actualiza la cantidad del producto en el carrito
                const updatedCartProducts = cart.map((item) => {
                    if (item.id === product.id && item.size === product.size) {
                        return { ...item, quantity }; // Actualiza la cantidad del producto
                    }
                    return item; // Retorna el producto sin cambios si no coincide
                });

                // Actualiza el estado del carrito con los productos actualizados
                set({ cart: updatedCartProducts });
            },
            removeProduct: (product: CartProduct) => {
                const { cart } = get();  // Obtiene el estado actual del carrito

                // Filtra el carrito para eliminar el producto especificado
                const updatedCartProducts = cart.filter(
                    (item) => !(item.id === product.id && item.size === product.size)   // Verifica si el producto es diferente al que se quiere eliminar.
                );

                // Actualiza el estado del carrito con los productos filtrados
                set({ cart: updatedCartProducts });
            },
            clearCart: () => {
                set({ cart: [] }); // Limpia el carrito estableciendo un array vacío
            }
        }),
        {
            name: "shopping-cart", // Nombre del almacenamiento persistente
        }
    )
);