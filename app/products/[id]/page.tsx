import { notFound } from "next/navigation";
import { getProduct } from "@/lib/api/products";
import { ProductDetailView } from "@/components/ProductDetailView";

type Params = {
    params: Promise<{id: string}>
}

export default async function ProductPage({params}: Params) {
    const {id} = await params;

    const productId = parseInt(id,10);

    if(Number.isNaN(productId) || productId < 1){
        notFound();
    }

    const product = await getProduct(productId)
    if(product === null){
        notFound();
    }

    return (
        <div className="min-h-screen container mx-auto p-4">
             <ProductDetailView  product = {product}/>
        </div>
       
    )
}