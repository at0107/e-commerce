import type{ Metadata } from "next"
import { getProducts } from "@/lib/api/products"
import { ProductGrid } from "@/components/ProductGrid";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Catalog",
    description: "Products from Fake Store API"
}

export default async function ProductsPage() {

    const products = await getProducts();

    return (
        <div className="min-h-screen container mx-auto p-4">
            <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Products</h1>
        <Link href="/products/add" className="bg-black text-white px-4 py-2 rounded hover:bg-zinc-800">
        Add Product
        </Link>
            </div>
            <ProductGrid products = {products}/>
        </div>
    )
}