export const revalidate = 60; // Revalidate en 60 segundos


import { getPaginatedProductsWithImages } from "@/actions";
import { Pagination } from "@/components";
import ProductGrid from "@/components/products/product-grid/ProductGrid";
import Title from "@/components/ui/title/Title";
import { redirect } from "next/navigation";




interface Props {
  searchParams: Promise<{ page?: string }>;
}


export default async function Home({ searchParams }: Props) {
  
  const resSearchParams = await searchParams;
  const page = resSearchParams?.page ? parseInt(resSearchParams.page) : 1;

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { products, currentPage, totalPages } = await getPaginatedProductsWithImages({page});



  if (!products || products.length === 0) {
    redirect('/');
  }


  return (
    <>
      <Title 
        title="Vienvenido al Shop"
        subtitle="Find the best products here"
        className="mb-2"
      />

      <ProductGrid products={products} />
      
      <Pagination 
        totalPages={totalPages} 
      />
    </>
  );
}
