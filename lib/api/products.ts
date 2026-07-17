import { STORE_API_URL, REVALIDATE_SECONDS } from "../constants";
import { Product,CreateProduct } from "@/types/product";

export async function getProducts(): Promise<Product[]> {
    const response = await fetch(`${STORE_API_URL}/products`, {
        next: {
            revalidate: REVALIDATE_SECONDS
        }
    });
    if (!response.ok) {
        throw new Error("Failed to fetch products");
    }
    const data: Product[] = await response.json();
    return data;
}

export async function getProduct(id: number): Promise<Product | null> {
    try {
        const response = await fetch(`${STORE_API_URL}/products/${id}`);
        if (!response.ok) {
            return null;
        }

        const text = await response.text();

        if (!text) {
            return null;
        }

        return JSON.parse(text)
    } catch (error) {
        console.error("Failed to fetch products", error)
        return null
    }

}

export async function addProduct(input: CreateProduct): Promise<Product>{
    const response = await fetch(`${STORE_API_URL}/products`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(input)
    })
    if(!response.ok){
        throw new  Error("Failed to add product")
    }

    const data:Product = await response.json()
    return data;
}

export async function removeProduct(id:number): Promise<Product>{
    const response = await fetch(`${STORE_API_URL}/products/${id}`,{
        method:"DELETE"
    })
    
    if(!response.ok){
        throw new Error("Failed to remove product")
    }

    const data:Product = await response.json();
    return data;
}































