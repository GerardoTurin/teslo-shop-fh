import { Title } from "@/components";
import { initialData } from "@/seed/seed";
import clsx from "clsx";
import Image from "next/image";
import { IoCardOutline } from "react-icons/io5";



const productInCart = [
    initialData.products[0],
    initialData.products[1],
    initialData.products[2],
]


interface Props {
    params: Promise<{ id: string }>;
}





export default async function OrderPage({ params }: Props) {

    const { id } = await params;

    // Todo: Verificar usuario y orden



    return (
        <div className="flex justify-center items-center mb-72 px-10 sm:px-0">

            <div className="flex flex-col w-[1000px]">
                <Title title={`Orden #${id}`} />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">

                    {/* Carrito */}
                    <div className="flex flex-col gap-5">

                        <div className={
                            clsx(
                                "flex items-center rounded-lg py-2 px-3.5 text-sm font-bold text-white mb-5",
                                {
                                    "bg-red-500": false,
                                    "bg-green-700": true
                                }
                            )
                        }>
                            <IoCardOutline size={30} />
                            {/* <span className="mx-2">Pendiente de Pago</span> */}
                            <span className="mx-2">Pagado</span>
                        </div>

                        {/* Items */}
                        {
                            productInCart.map(producto => (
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
                                        <p className="text-gray-600">${producto.price} x 3</p>
                                        <p className="text-gray-600 font-bold">
                                            Subtotal: ${producto.price * 3}
                                        </p>

                                    </div>
                                </div>
                            ))
                        }
                    </div>








                    {/* CheckOut - Resumen de Orden */}
                    <div className=" bg-white rounded-xl shadow-xl p-7">



                        <h2 className="text-2xl mb-2 font-bold">
                            Direccion de Entrega
                        </h2>

                        <div className="mb-10">
                            <p className="text-lg font-semibold">Gerardo Turin</p>
                            <p className="text-gray-600">Calle Falsa 123</p>
                            <p className="text-gray-600">Ciudad, Estado, CP</p>
                            <p className="text-gray-600">CP: 5941</p>
                            <p className="text-gray-600">Teléfono: (123) 456-7890</p>
                        </div>

                        {/* Divider */}
                        <div className=" w-full h-0.5 rounded bg-gray-200 mb-10" />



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
                            <div className={
                                clsx(
                                    "flex items-center rounded-lg py-2 px-3.5 text-sm font-bold text-white mb-5",
                                    {
                                        "bg-red-500": false,
                                        "bg-green-700": true
                                    }
                                )
                            }>
                                <IoCardOutline size={30} />
                                {/* <span className="mx-2">Pendiente de Pago</span> */}
                                <span className="mx-2">Pagado</span>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

        </div>
    );
}