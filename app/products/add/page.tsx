import { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { addProduct } from "@/lib/api/products";

export const metadata: Metadata = {
    title: "Add Product",
    description: "Add new product to the store"
}

async function createProductAction(formData: FormData){
    'use server'

    const title = String(formData.get("title") || "").trim()
    const price = Number(formData.get("price"))
    const description = String(formData.get("description") || "").trim()
    const category = String(formData.get("category") || "").trim()
    const image = String(formData.get("image") || "").trim()

    if(!title || !price || !description || !category || !image){
        throw new Error("Fill all fields correctly")
    }

    addProduct({title,price,description,category,image})
    redirect('/products')
}

export default function AddProductPage(){
    return (
        <div className="min-h-screen container mx-auto p-4">
            <Link href='/products' className="text-blue-600 hover:underline">
            Back to catalog
            </Link>
            <h1 className="text-2xl font-bold">
                Add Product
            </h1>
            <form action={createProductAction} className="flex flex-col gap-2">
                <label htmlFor="title">Title:</label>
                <input type="text" name="title" required id="title" className="border p-2 rounded-md" />

                <label htmlFor="price">Price:</label>
                <input type="text" name="price" required id="price" className="border p-2 rounded-md" />

                <label htmlFor="description">Description:</label>
                <textarea rows={4} name="description" required id="description" className="border p-2 rounded-md" />

                 <label htmlFor="category">Category::</label>
                <input type="text" name="category" required id="category" className="border p-2 rounded-md" />

                 <label htmlFor="image">Image:</label>
                <input type="text" name="image" required id="image" className="border p-2 rounded-md" />

                <button type="submit" className="bg-zinc-600 text-white p-2 rounded-md hover:bg-zinc-800 cursor-pointer" >Add Product</button>

            </form>
        </div>
    )
}