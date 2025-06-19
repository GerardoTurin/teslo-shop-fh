"use server";

import prisma from "@/lib/prisma";

export const getProductBySlug = async (slug: string) => {

    try {

        const product = await prisma.product.findFirst({
            include: {
                ProductImage: {
                    select: {
                        url: true
                    }
                }
            },
            where: {
                slug: slug
            }
        })

        if (!product) return null;

        return {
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
        }



    } catch (error) {
        console.error("Error fetching product by slug:", error);
        throw new Error("Failed to fetch product by slug");
    }


}