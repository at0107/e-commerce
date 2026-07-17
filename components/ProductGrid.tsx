import { Product } from "@/types/product"
import Image from "next/image"
import Link from "next/link"

export function ProductGrid({ products }: { products: Product[] }) {
    return (
        <div>
            <ul className="grid grid-cols-1 lg:grid-cols-4 md:grid-cols-2 gap-4 p-4">
                {
                    products.map(product => <li key={product.id} className=" shadow-md p-4">

                        <Link href={`products/${product.id}`}>
                               <div className="relative aspect-square">
                            <Image
                                src={product.image}
                                alt={product.title}
                                fill
                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                className="object-contain"
                            />
                        </div>
                        <div><span className=" font-bold ">Category: </span>{product.category}</div>
                        <div>
                            <span className="font-bold">Title:</span>{product.title}
                        </div>
                        <div>
                            <span className="font-bold">Price:</span> {product.price}
                        </div>
                        </Link>
                     
                    </li>)
                }
            </ul>
        </div>
    )
} 