import { QuantitySelector, Title } from "@/components";
import { initialData } from "@/seed/seed";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";


const productInCart = [
    initialData.products[0],
    initialData.products[1],
    initialData.products[2],
]



export default function CartPage() {


    //redirect("/empty");


    return (
        <div className="flex justify-center items-center mb-72 px-10 sm:px-0">
            
            <div className="flex flex-col w-[1000px]">
                <Title title="Cart" />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">

                    {/* Carrito */}
                    <div className="flex flex-col gap-5">
                        
                        <span className="text-xl">
                            Agregar más productos al carrito
                        </span>
                        
                        <Link href="/" className="underline mb-5 btn-primary">
                            Continuar comprando
                        </Link>

                        {/* Items */}
                        {
                            productInCart.map( producto => (
                                <div key={producto.slug} className="flex mb-5">
                                    <Image
                                        src={`/products/${producto.images[0]}`}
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
                                        <p className="text-lg font-semibold">{producto.title}</p>
                                        <p className="text-gray-600">${producto.price}</p>
                                        <QuantitySelector quantity={1} />
                                        <button className="underline mt-3 cursor-pointer">
                                            Remover del carrito
                                        </button>
                                    </div>
                                </div>
                            ))
                        }
                    </div>
                    
                    
                    
                    
                    
                    
                    

                    {/* CheckOut - Resumen de Orden */}
                    <div className="bg-white rounded-xl shadow-xl p-7 h-fit">
                        <h2 className="text-2xl mb-2">
                            Resumen de Orden
                        </h2>

                        <div className="grid grid-cols-2">
                            <span>Nro. Productos</span>
                            <span className="text-right">3 Articulos</span>
                            
                            
                            <span>Subtotal</span>
                            <span className="text-right">$ 100</span>
                            
                            
                            <span>Impuestos (15%)</span>
                            <span className="text-right">$ 15</span>
                            
                            
                            <span className="mt-5 text-2xl">Total:</span>
                            <span className="mt-5 text-2xl text-right">$ 100</span>
                        </div>



                        <div className="mt-5 mb-2 w-full">
                            <Link href="/checkout/address" className="flex btn-primary justify-center">
                                Proceder al pago
                            </Link>
                        </div>



                    </div>




                </div>
            </div>

        </div>
    );
}