'user-server';

import { Gender } from "@/generated/prisma";
import prisma from "@/lib/prisma";



interface PaginationOptions {
    page?: number;
    take?: number;
    gender?: Gender;
}




export const getPaginatedProductsWithImages = async ({ page = 1, take = 12, gender }: PaginationOptions) => {

    if ( isNaN(Number(page)) ) page = 1;
    if ( page < 1 ) page = 1;
    if ( isNaN(Number(take)) ) take = 12;



    try {

        // 1 - Obtener los productos
        const products = await prisma.product.findMany({
            take: take,
            skip: (page - 1) * take, // Calcula el número de productos a omitir
            include: {
                ProductImage: {
                    take: 2, // Retorna solo las primeras 2 imágenes
                    select: {
                        url: true
                    }
                }
            },
            where: {
                gender: gender
            }
        })



        // 2 - Ontener el total de páginas
        // TODO: 
        const totalCount = await prisma.product.count({
            where: {
                gender: gender
            }
        });
        const totalPages = Math.ceil(totalCount / take);



        return {
            currentPage: page,
            totalPages: totalPages,
            products: products.map(product => ({
                id: product.id,
                title: product.title,
                description: product.description ?? '', // <-- Asegura string
                images: product.ProductImage.map(image => image.url),
                inStock: product.inStock,
                price: product.price,
                sizes: product.size,
                slug: product.slug,
                tags: product.tags,
                gender: product.gender
            }))
        }

    } catch (error) {
        throw new Error(`Error fetching products: ${error}`);
    }
};


