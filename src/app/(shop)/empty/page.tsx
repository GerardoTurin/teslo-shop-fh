import Link from "next/link";
import { IoCartOutline } from "react-icons/io5";

export default function EmptyPage() {
    return (
        <div className="flex justify-center items-center h-[800px]">
            <IoCartOutline size={ 80 } className="mx-5" />

            <div className="flex flex-col items-center gap-2">
                <h1 className="text-xl font-semibold">Tu carrito está vacío</h1>
                <Link href="/" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors">
                    Ir a la tienda
                </Link>
            </div>

        </div>
    );
}