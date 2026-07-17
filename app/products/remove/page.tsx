import { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { removeProduct } from "@/lib/api/products";

export const metadata: Metadata = {
    title: 'Remove Product',
    description: 'Delete product from the store'
}

async function removeProductAction(formData:FormData){
    "use server"
    const id = Number(formData.get('id'));
    if(!id || Number.isNaN(id) || id < 1){
        throw new Error('Enter a valid product id')
    }

    await removeProduct(id);
    redirect('/products')
}

export default function RemoveProductPage(){
    return (
        <div className="min-h-screen container mx-auto p-4">
            <Link href='/products' className="text-blue-600 hover:underline">
                Back To Catalog
            </Link>

            <h1 className=" text-2xl font-bold">
                Remove Product
            </h1>

            <form action="{removeProductAction}" className="flex flex-col">

                <label htmlFor="id">Product ID: </label>
                <input id="number" name="id" type="number" required min={1} className="border p-2 rounded-md" />

                <button type="submit" className=" bg-red-600 text-white p-2 rounded-md hover:bg-red-800 cursor-pointer">
                    REMOVE PRODUCT
                </button>

            </form>
        </div>
    )
}