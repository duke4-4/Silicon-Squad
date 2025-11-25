import Link from 'next/link'
import { Navigation } from '@/components/navigation'

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <Link href="/" className="text-2xl font-bold text-gray-900">
                E-Commerce
              </Link>
            </div>
            <Navigation />
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-gray-900 sm:text-5xl">
            Welcome to Our Store
          </h2>
          <p className="mt-4 text-xl text-gray-600">
            Discover amazing products at great prices
          </p>
          <div className="mt-8">
            <Link
              href="/products"
              className="bg-blue-600 text-white px-6 py-3 rounded-md text-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Shop Now
            </Link>
          </div>
        </div>

        {/* Featured Products Preview */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
            Featured Products
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Placeholder for featured products */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="h-48 bg-gray-200 rounded-md mb-4 flex items-center justify-center">
                <span className="text-gray-500">Product Image</span>
              </div>
              <h4 className="text-lg font-semibold text-gray-900">Sample Product 1</h4>
              <p className="text-gray-600 mt-2">$99.99</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="h-48 bg-gray-200 rounded-md mb-4 flex items-center justify-center">
                <span className="text-gray-500">Product Image</span>
              </div>
              <h4 className="text-lg font-semibold text-gray-900">Sample Product 2</h4>
              <p className="text-gray-600 mt-2">$149.99</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="h-48 bg-gray-200 rounded-md mb-4 flex items-center justify-center">
                <span className="text-gray-500">Product Image</span>
              </div>
              <h4 className="text-lg font-semibold text-gray-900">Sample Product 3</h4>
              <p className="text-gray-600 mt-2">$79.99</p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <p>&copy; 2024 E-Commerce Platform. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
