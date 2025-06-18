/* eslint-disable @typescript-eslint/no-unused-vars */



export const revalidate = 60; // Revalidate en 60 segundos


import { getPaginatedProductsWithImages } from "@/actions";
import { Pagination, ProductGrid, Title } from "@/components";
import { Gender } from "@/generated/prisma";
import { redirect } from "next/navigation";


interface Props {
    params: {
        gender: string;
    },
    searchParams: {
        page?: string;
    }
}




export default async function GenderPage({ params, searchParams }: Props) {
    const { gender } = await params;




    const resSearchParams = await searchParams;
    const page = resSearchParams?.page ? parseInt(resSearchParams.page) : 1;

    const { products, currentPage, totalPages } = await getPaginatedProductsWithImages({ 
        page, 
        gender: gender as Gender
    });



    if (!products || products.length === 0) {
        redirect(`/gender/${gender}`);
    }






    const labels: Record<string, string> = {
        'men': 'Hombres',
        'women': 'Mujeres',
        'kid': 'Niños',
        'unisex': 'Todos'
    }




    /* if (id === "kids") {
        notFound();
    } */

    return (
        <>
            <Title
                title={`Articulos para ${labels[gender]}`}
                subtitle="Todos los productos"
                className="mb-2"
            />

            <ProductGrid products={products} />

            <Pagination
                totalPages={totalPages}
            />
        </>
    );
}