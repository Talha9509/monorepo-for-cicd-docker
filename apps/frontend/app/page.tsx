import Image from "next/image";
import Link from 'next/link'
import {prismaClient} from '@repo/db/client'

export default async function Home() {
  const users= await prismaClient.user.findMany()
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
    <div>
      {JSON.stringify(users)}
    </div>
    </>
  );
}

export const revalidate=60
// or
// export const dynamic='force-dynamic'
