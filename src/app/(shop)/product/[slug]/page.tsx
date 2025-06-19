/* eslint-disable @typescript-eslint/no-unused-vars */
export const revalidate = 604800; // 7 days in seconds

import type { Metadata, ResolvingMetadata } from 'next'

import { getProductBySlug } from "@/actions";
import { ProductMobileSlidesShow, ProductSlidesShow, QuantitySelector, SizeSelector, StockLabel } from "@/components";
import { titleFonts } from "@/config/fonts";
import { notFound } from "next/navigation";

interface Props {
    params: Promise<{ slug: string }>;
}




/* type Props = {
    params: Promise<{ slug: string }>
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
} */

export async function generateMetadata(
    { params }: Props,
    parent: ResolvingMetadata
): Promise<Metadata> {
    const slug = (await params).slug

    // fetch post information
    const product = await getProductBySlug(slug);

    return {
        title: product?.title ?? "Producto no encontrado",
        description: product?.description ?? "Descripción no disponible",
        openGraph: {
            title: product?.title ?? "Producto no encontrado",
            description: product?.description ?? "Descripción no disponible",
            images: [`/products/${product?.images[1]}`],
        },
    }
}





export default async function ProductPage({ params }: Props) {

    const { slug } = await params;
    const product = await getProductBySlug(slug);

    if (!product) {
        notFound();
    }

    return (
        <div className="mt-5 mb-20 grid grid-cols-1 md:grid-cols-3 gap-3">


            {/* SlideShow */}
            <div className="col-span-1 md:col-span-2">

                {/* Mobile */}
                <ProductMobileSlidesShow
                    images={product.images}
                    title={product.title}
                    className="block md:hidden"
                />

                {/* Desktop */}
                <ProductSlidesShow
                    images={product.images}
                    title={product.title}
                    className="hidden md:block"
                />
            </div>



            {/* Detalles */}
            <div className="col-span-1 px-5">
                <StockLabel slug={product.slug} />

                <h1 className={` ${titleFonts.className} antialiased text-xl font-bold`}>
                    {product.title}
                </h1>

                <p className="text-lg mb-5">
                    ${product.price}
                </p>



                {/* Selector Talla */}
                <SizeSelector
                    selectedSize={product.sizes[1]} // Assuming the first size is selected by default
                    availableSizes={product.sizes}
                />

                {/* Selector Cantidad */}
                <QuantitySelector
                    quantity={1} // Assuming 1 is the default selected quantity
                />



                {/* Boton */}
                <button className="btn-primary my-5">
                    Agregar al carrito
                </button>


                {/* Descripcion */}
                <h3 className="font-bold text-sm">
                    Descripción
                </h3>
                <p className="font-light">
                    {product.description}
                </p>

            </div>
        </div>
    );
}