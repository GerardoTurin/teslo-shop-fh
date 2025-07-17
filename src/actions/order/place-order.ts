/* eslint-disable @typescript-eslint/no-unused-vars */
"use server";

import { auth } from "@/auth.config";
import type { AddressP, Size } from "@/interfaces";
import prisma from "@/lib/prisma";



interface ProductToOrder {
    productId: string;
    quantity: number;
    size: Size;
}



export const placeOrder = async (productIds: ProductToOrder[], address: AddressP) => {


    const session = await auth();
    const userId = session?.user?.id;



    // Verificar si el usuario está autenticado
    if (!userId) {
        return {
            success: false,
            error: "Usuario no autenticado",
        }
    }



    // Obtener la información de los productos a ordenar.
    // Se pueden llevar mas de 2 productos con el mismo ID.
    const products = await prisma.product.findMany({
        where: {
            id: {
                in: productIds.map(p => p.productId),
            },
        }
    });


    console.log({ products });

    // Caulcular montos // Encabezado de la orden
    const itemsInOrder = productIds.reduce((count, p) => count + p.quantity, 0);    // Se cuentan los items en la orden.
    console.log({ itemsInOrder });


    // Totales: total, subtotal, tax...
    const { subTotal, tax, total } = productIds.reduce((totals, item) => {

        const productQuatity = item.quantity;
        const product = products.find(p => p.id === item.productId);

        if (!product) throw new Error(`Producto con ID ${item.productId} no encontrado`);

        const subTotalItem = product.price * productQuatity; // Precio del producto por la cantidad

        totals.subTotal += subTotalItem; // Se suma al subtotal
        totals.tax += subTotalItem * 0.15; // Se calcula el impuesto (15% del subtotal)
        totals.total += subTotalItem * 1.15; // Se suma el impuesto al subtotal para obtener el total

        return totals;
    }, { subTotal: 0, tax: 0, total: 0 })



    // Crear la transacción de la base de datos

    try {
        const prismaTx = await prisma.$transaction(async (tx) => {

            // 1. Actualizar el stock de los productos.
            const updatedProductsPromises = products.map((product) => {

                // Acumular los valores de cantidad de productos por ID.
                const productQuatity = productIds.filter(p => p.productId === product.id).reduce((count, p) => count + p.quantity, 0); // Se cuentan las cantidades de los productos
                if (productQuatity === 0) {
                    throw new Error(`Cantidad de producto ${product.id} no puede ser 0`);
                }

                return tx.product.update({
                    where: { id: product.id },
                    data: {
                        //inStock: product.inStock - productQuatity, // Se resta la cantidad de productos al stock
                        inStock: {
                            decrement: productQuatity, // Se decrementa la cantidad de productos al stock
                        }
                    }
                });
            });


            // Esperar a que se actualicen todos los productos
            // Esto es necesario para que se actualicen los productos antes de crear la orden.
            const updatedProducts = await Promise.all(updatedProductsPromises);



            // Verificar valores negativos en las existencias de los productos.
            updatedProducts.forEach((product) => {
                if (product.inStock < 0) {
                    throw new Error(`El producto ${product.title} tiene un stock negativo.`);
                }
            });





            // 2. Crear la orden - Encabezado de la orden - Detalles de la orden
            const order = await tx.order.create({
                data: {
                    userId: userId, // ID del usuario autenticado
                    itemsInOrder: itemsInOrder, // Cantidad de items en la orden
                    subTotal: subTotal,
                    tax: tax,
                    total: total,

                    OrderItem: {
                        createMany: {
                            data: productIds.map(p => ({
                                productId: p.productId,
                                quantity: p.quantity,
                                size: p.size,
                                price: products.find(product => product.id === p.productId)?.price || 0, // Precio del producto
                            }))
                        }
                    }
                }
            });


            // Validar si el price es 0, entocnes lanzar un error
            if (order.total === 0) {
                throw new Error("El total de la orden no puede ser 0. Verifica los productos y cantidades.");
            }


            // 3. Crear la dirección de la orden.
            const { country, ...rest } = address;

            const orderAddress = await tx.orderAddress.create({
                data: {
                    ...rest,
                    countryId: country, // Guardar el nombre del país
                    orderId: order.id, // Relacionar la dirección con la orden
                }
            });

            return {
                order: order,
                orderAddress: orderAddress,
                updatedProducts: updatedProducts
            };
        });


        return {
            success: true,
            order: prismaTx.order,
            prismaTx: prismaTx,
            message: "Orden creada exitosamente",
        }


    } catch (error) {
        console.error(error);
        return {
            success: false,
            errorMessage: "Error al procesar la orden. Inténtalo de nuevo más tarde.",
        }
    }






}