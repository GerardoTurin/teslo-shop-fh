/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { ProductGrid, Title } from "@/components";
import { Category } from "@/interfaces";
import { initialData } from "@/seed/seed";
import { notFound } from "next/navigation";

const seedProducts = initialData.products;

interface Props {
    params: {
        id: Category;
    };
}


export default function CategoryPage({ params }: Props) {
    const { id } = params;
    const products = seedProducts.filter(product => product.gender === id); // Filter products para retornar solo los de la categoría...
    
    const labels: Record<Category,string> = {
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
                title={`Articulos para ${ labels[id] }`}
                subtitle="Todos los productos"
                className="mb-2"
            />

            <ProductGrid products={products} />
        </>
    );
}