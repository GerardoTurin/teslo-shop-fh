"use client";

import { getStockBySlug } from "@/actions/products/get-stock-by-slug";
import { titleFonts } from "@/config/fonts";
import { useEffect, useState } from "react";


interface Props {
    slug: string;
}

const StockLabel = ({ slug }: Props) => {

    const [stock, setStock] = useState<number>(0);
    const [loading, setLoading] = useState<boolean>(true);


    useEffect(() => {
        getStock();
    }
    , []);  // eslint-disable-line react-hooks/exhaustive-deps




    const getStock = async () => {
        const inStokk = await getStockBySlug(slug);
        setStock(inStokk);

        setLoading(false);
    }


    return (
        <>
            {
                loading ?
                (
                    <h1 className={` ${titleFonts.className} antialiased text-lg bg-gray-300 animate-pulse`}>
                        Cargando stock...
                    </h1>
                ) :
                (
                    <h1 className={` ${titleFonts.className} antialiased text-lg font-bold`}>
                        Stock: {stock}
                        {/*  {stock > 0 && <span className="text-green-500"> En Stock</span>} */}
                </h1>
                )
            }


        </>
    )
}

export default StockLabel;