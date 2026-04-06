import Image from "next/image";
import Link from 'next/link'

export default function Home() {
  return (
    <>
    <div>
      <Link href={"/home"}>
      <button className="border p-5 m-5">home</button>
      </Link>
      <Link href={"/backend"}>
      <button className=" border  p-5 m-5">backend</button>
      </Link>
      <Link href={"/chat"}>
      <button className=" border p-5 m-5">chat</button>
      </Link>
    </div>
    </>
  );
}
