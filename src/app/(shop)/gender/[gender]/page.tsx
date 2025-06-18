/* eslint-disable @typescript-eslint/no-unused-vars */
export const revalidate = 60; // Revalidate en 60 segundos
import { getPaginatedProductsWithImages } from "@/actions";
import { Pagination, ProductGrid, Title } from "@/components";
import { Gender } from "@/generated/prisma";
import { redirect } from "next/navigation";


/* interface Props {
    params: {
        gender: Promise<string>
    },
    searchParams: {
        page?: Promise<string>
    }
} */



interface Props {
    params: Promise<{ gender: string }>;
    searchParams: Promise<{ page?: string }>;
}




export default async function GenderPage({ params, searchParams }: Props) {
    //const { gender } = params;


    const { gender } = await params;
    const { page } = await searchParams;


    //const resolvedGender = await gender;




    const pageNum = page ? parseInt(await page) : 1;
    const { products, currentPage, totalPages } = await getPaginatedProductsWithImages({ 
        page: pageNum,
        gender: gender as unknown as Gender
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