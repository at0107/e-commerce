import Link from "next/link";


export function AppHeader() {
  return (
    <header className=" p-4 flex justify-between items-center border-b-2 border-zinc-200">
      <div>
          <p>My App</p>
      </div>

       
       <nav className="flex gap-4">
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
        <Link href="/products/add">Add new product</Link>
        <Link href="/products/remove">Remove product</Link>
        <Link href="/products">Products</Link>
       </nav>
    </header>
  );
}