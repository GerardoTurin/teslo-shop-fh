import { getOrderById } from "@/actions/order/get-order-by-id";
import { Title } from "@/components";
import { currencyFormat } from "@/utils";
import clsx from "clsx";
import Image from "next/image";
import { redirect } from "next/navigation";
import { IoCardOutline } from "react-icons/io5";



interface Props {
    params: Promise<{ id: string }>;
}





export default async function OrderPageById({ params }: Props) {

    const { id } = await params;

    // Todo: LLamar serer action para obtener la orden por id
    const resp = await getOrderById(id);

    if (!resp?.success) {
        redirect('/');
    }


    const address = resp?.order?.OrderAddress;

    return (
        <div className="flex justify-center items-center mb-72 px-10 sm:px-0">

            <div className="flex flex-col w-[1000px]">
                <Title title={`Orden #${id.split('-').at(-1)}`} />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">

                    {/* Carrito */}
                    <div className="flex flex-col gap-5">

                        <div className={
                            clsx(
                                "flex items-center rounded-lg py-2 px-3.5 text-sm font-bold text-white mb-5",
                                {
                                    //"bg-red-500": false,
                                    "bg-red-500": !resp?.order?.isPaid,
                                    "bg-green-700": resp?.order?.isPaid
                                }
                            )
                        }>
                            <IoCardOutline size={30} />
                            <span className="mx-2">
                                {
                                    resp?.order?.isPaid
                                        ? "Pagado"
                                        : "Pendiente de Pago"
                                }
                            </span>
                        </div>

                        {/* Items */}
                        {
                            resp?.order?.OrderItem.map(item => (
                                <div key={item.product.slug + '-' + item.size} className="flex mb-5">
                                    <Image
                                        src={`/products/${item.product.ProductImage[0].url}`}
                                        alt={item.product.title}
                                        width={100}
                                        height={100}
                                        style={{
                                            width: "100px",
                                            height: "100px"
                                        }}
                                        className="mr-5 rounded"
                                    />


                                    <div className="flex flex-col">
                                        <p className="text-lg font-semibold">{item.product.title}</p>
                                        <p className="text-gray-600">${item.price} x {item.quantity}</p>
                                        <p className="text-gray-600 font-bold">
                                            Subtotal:{currencyFormat(item.price * 3)}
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
                            <p className="text-lg font-semibold">
                                {address?.firstName} {address?.lastName}
                            </p>
                            <p className="text-gray-600">
                                {address?.address} {address?.address2 ? `, ${address.address2}` : ''}
                            </p>
                            <p className="text-gray-600">
                                {address?.city}, {address?.countryId}
                            </p>
                            <p className="text-gray-600">
                                {address?.postalCode}
                            </p>
                            <p className="text-gray-600">
                                {address?.phone}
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
                                {resp?.order?.itemsInOrder === 1 ? `${resp?.order?.itemsInOrder} Producto` : `${resp?.order?.itemsInOrder} Productos`}
                            </span>


                            <span>Subtotal</span>
                            <span className="text-right">
                                {currencyFormat(resp?.order?.subTotal ?? 0)}
                            </span>


                            <span>Impuestos (15%)</span>
                            <span className="text-right">
                                {currencyFormat(resp?.order?.tax ?? 0)}
                            </span>


                            <span className="mt-5 text-2xl">Total:</span>
                            <span className="mt-5 text-2xl text-right">
                                {currencyFormat(resp?.order?.total ?? 0)}
                            </span>
                        </div>



                        <div className="mt-5 mb-2 w-full">
                            <div className={
                                clsx(
                                    "flex items-center rounded-lg py-2 px-3.5 text-sm font-bold text-white mb-5",
                                    {
                                        "bg-red-500": !resp?.order?.isPaid,
                                        "bg-green-700": resp?.order?.isPaid
                                    }
                                )
                            }>
                                <IoCardOutline size={30} />
                                {/* <span className="mx-2">Pendiente de Pago</span> */}
                                <span className="mx-2">
                                    {
                                        resp?.order?.isPaid
                                            ? "Pagado"
                                            : "Pendiente de Pago"
                                    }
                                </span>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

        </div>
    );
}