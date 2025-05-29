import { titleFonts } from "@/config/fonts";
import Image from "next/image";
import Link from "next/link";

const PageNotFound = () => {
    return (
        <div className="flex flex-col-reverse md:flex-row h-[800px] w-full items-center justify-center align-middle">
            <div className="text-center px-5 mx-5">
                <h2 className={`${titleFonts.className} antialiased text-8xl`}>
                    404
                </h2>
                <p className="text-2xl text-gray-600 font-semibold">
                    Opps ! Lo sentimos, no hemos podido encontrar la página que buscas.
                </p>
                <p>
                    <span>Puedes regresar a</span>
                    <Link href="/" className="text-blue-500 hover:text-blue-700 text-xl">
                        &nbsp;la página de inicio
                    </Link>
                </p>
            </div>


            <div className="px-5 mx-5">
                <Image 
                    src="/imgs/starman_750x750.png"
                    alt="Page not found"
                    className="p-5 sm:p-0"
                    width={500}
                    height={500}
                />
            </div>


        </div>
    )
}

export default PageNotFound;