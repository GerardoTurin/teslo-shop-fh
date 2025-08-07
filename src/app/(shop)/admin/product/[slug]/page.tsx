import { getCategories, getProductBySlug } from "@/actions";
import { Title } from "@/components";
import { redirect } from "next/navigation";
import { ProductForm } from "./ui/ProductForm";


interface Props {
    params: {
        slug: string
    };
}

export default async function ProductPage({ params }: Props) {

    const { slug } = await params;

    // USANDO PROMISE.ALL
    const [ product, categories ] = await Promise.all([ getProductBySlug(slug), getCategories() ]);


    //TODO: new product not found page
    if (!product) {
        redirect(`/admin/products`);
    }

    const title = ( slug === 'new' ) ? 'Nuevo producto' : 'Editar producto';

    return (
        <>
            <Title title={title} />
            <ProductForm product={product} categories={categories} />
        </>
    );
}