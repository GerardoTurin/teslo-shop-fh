'use client';

import { generatePaginationNumbers } from "@/utils";
import clsx from "clsx";
import Link from "next/link";
import { redirect, usePathname, useSearchParams } from "next/navigation";
import { IoChevronBackOutline, IoChevronForwardOutline } from "react-icons/io5";


interface Props {
    totalPages: number;
}



const Pagination = ({ totalPages }: Props) => {

    const pathName = usePathname();
    const searchParams = useSearchParams();


    const pageString = searchParams.get('page') || 1; // Obtiene el número de página de los parámetros de búsqueda, o '1' si no existe
    const currentPage = isNaN(Number(pageString)) ? 1 : Number(pageString); // Convierte el número de página a un entero, o usa 1 si no es un número válido
    
    if (currentPage < 1 || isNaN(Number(pageString))) {
        redirect(pathName); // Redirige a la página principal si el número de página es menor a 1
    }


    const allPages = generatePaginationNumbers(currentPage, totalPages);


    const createPageUrl = (pageNumber: number | string) => {
        const params = new URLSearchParams(searchParams.toString());

        if ( pageNumber === '...') {
            return `${pathName}?${params.toString()}`; // Retorna la URL sin el número de página
        }

        if ( +pageNumber <= 0) {
            return `${pathName}`; // Retorna href="/men,women,kid" si la página es 0
        }

        if ( +pageNumber > totalPages ) {
            return `${pathName}?${params.toString()}`; // Retorna la URL sin el número de página si es mayor al total
        }


        params.set('page', String(pageNumber)); // Actualiza el número de página en los parámetros de búsqueda
        return `${pathName}?${params.toString()}`; // Retorna la URL con los parámetros actualizados
    }


    return (
        <div className="flex justify-center text-center mt-10 mb-32">
            <nav aria-label="Page navigation example">
                <ul className="flex list-style-none">
                    <li className="page-item">
                        <Link
                        className="page-link relative block py-1.5 px-3 border-0 bg-transparent outline-none transition-all duration-300 rounded text-gray-800 hover:text-gray-800 hover:bg-gray-200 focus:shadow-none"
                        href={createPageUrl(currentPage - 1)}>
                            <IoChevronBackOutline size={30} />
                        </Link>
                    </li>



                    {
                        allPages.map((page, index) => (
                            <li key={index} className="page-item">
                                <Link
                                    className={
                                        clsx(
                                            "page-link relative block py-1.5 px-3 border-0 outline-none transition-all duration-300 rounded",
                                            {
                                                "bg-blue-500 text-white shadow-sm hover:bg-blue-700": page === currentPage
                                            }

                                        )
                                    }
                                    href={createPageUrl(page)}>
                                    {page}
                                </Link>
                            </li>
                        ))
                    }





                   {/*  <li className="page-item">
                        <a
                        className="page-link relative block py-1.5 px-3 border-0 bg-transparent outline-none transition-all duration-300 rounded text-gray-800 hover:text-gray-800 hover:bg-gray-200 focus:shadow-none"
                        href="#">
                            1
                        </a>
                    </li> */}


                    <li className="page-item">
                        <Link
                        className="page-link relative block py-1.5 px-3 border-0 bg-transparent outline-none transition-all duration-300 rounded text-gray-800 hover:text-gray-800 hover:bg-gray-200 focus:shadow-none"
                        href={createPageUrl(currentPage + 1)}>
                            <IoChevronForwardOutline size={30} />
                        </Link>
                    </li>
                </ul>
            </nav>
        </div>
    )
}

export default Pagination;