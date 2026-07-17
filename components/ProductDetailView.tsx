import { Product } from "@/types/product";
import Image from "next/image";
import Link from "next/link";

export function ProductDetailView({product} : {product: Product}){
    return (
        <div className="flex justify-between items-center gap-4">
            <div className="relative aspect-square w-[50%]">
        <Image
            src={product.image}
            alt={product.title}
            fill
            sizes = "(max-width: 1024px) 100vw, 50vw"
            className="object-contain"
            />
            </div>

            <div className="w-[50%]">
                      <div><span className=" font-bold">Category:</span> {product.category}</div>
                      <div><span className=" font-bold">Title:</span> {product.title}</div>
                      <div><span className=" font-bold">Description:</span> {product.description}</div>
                      <div><span className=" font-bold">Price:</span> {product.price}</div>  
            </div>
        </div>
    )
}