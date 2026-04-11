// import {PrismaClient} from "@prisma/client"

// export const prismaClient:PrismaClient= new PrismaClient();

import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
import 'dotenv/config'

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })
console.log( process.env.DATABASE_URL)
console.log(adapter)

export const prismaClient = new PrismaClient({
  adapter
})