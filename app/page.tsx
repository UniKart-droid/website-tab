import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="h-screen bg-white ">
      <div className="text-orange-700 text-center justify-center text-4xl m-5">
        Welcome to my Home page
      </div>
      <div className="text-blue-800 flex flex-col p-3">
        <Link href="/about">Go to About Page</Link>
        <Link href="/services">Go to Services Page</Link>
      </div>
    </div>
  );
}
