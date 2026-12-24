

import { Product } from "@repo/types";
import ProductElement from "./ProductElement";

interface Props {
    products: Product[]
}

export default function ProductsList({ products }: Props) {


    return (
        <main className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-3 sm:gap-10 md:gap-x-7 gap-y-10  md:gap-13 lg:gap-x-5 lg:gap-y-15 xl:gap-x-10   w-full">
            {products?.map((product) =>
                <ProductElement key={product.id} product={product} />
            )}


        </main>
    )
}