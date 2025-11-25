import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const products = [
  {
    name: "Wireless Bluetooth Headphones",
    description: "High-quality wireless headphones with noise cancellation and 30-hour battery life",
    price: 199.99,
    category: "Electronics",
    stock: 50,
    image: "/images/headphones.jpg"
  },
  {
    name: "Smart Watch Series 5",
    description: "Advanced smartwatch with health monitoring, GPS, and water resistance",
    price: 299.99,
    category: "Electronics",
    stock: 30,
    image: "/images/smartwatch.jpg"
  },
  {
    name: "Ergonomic Office Chair",
    description: "Comfortable office chair with lumbar support and adjustable height",
    price: 349.99,
    category: "Furniture",
    stock: 20,
    image: "/images/chair.jpg"
  },
  {
    name: "Organic Cotton T-Shirt",
    description: "Soft and sustainable organic cotton t-shirt in various colors",
    price: 29.99,
    category: "Clothing",
    stock: 100,
    image: "/images/tshirt.jpg"
  },
  {
    name: "Professional Camera Lens",
    description: "85mm f/1.4 portrait lens for professional photography",
    price: 899.99,
    category: "Electronics",
    stock: 15,
    image: "/images/lens.jpg"
  },
  {
    name: "Yoga Mat Premium",
    description: "Non-slip yoga mat made from natural rubber with 6mm thickness",
    price: 79.99,
    category: "Sports",
    stock: 40,
    image: "/images/yogamat.jpg"
  },
  {
    name: "Coffee Maker Deluxe",
    description: "Programmable coffee maker with thermal carafe and grinder",
    price: 149.99,
    category: "Appliances",
    stock: 25,
    image: "/images/coffeemaker.jpg"
  },
  {
    name: "Leather Wallet",
    description: "Genuine leather wallet with RFID protection and multiple card slots",
    price: 49.99,
    category: "Accessories",
    stock: 75,
    image: "/images/wallet.jpg"
  }
]

async function main() {
  console.log('Start seeding ...')

  for (const product of products) {
    const result = await prisma.product.upsert({
      where: { name: product.name },
      update: {},
      create: product,
    })
    console.log(`Created product: ${result.name}`)
  }

  console.log('Seeding finished.')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
