'use client'

import { useSession, signOut } from 'next-auth/react'
import Link from 'next/link'
import { Button } from './ui/button'

export function Navigation() {
  const { data: session, status } = useSession()

  if (status === 'loading') {
    return (
      <nav className="flex space-x-8">
        <div className="text-gray-500">Loading...</div>
      </nav>
    )
  }

  return (
    <nav className="flex items-center space-x-8">
      <Link href="/" className="text-gray-700 hover:text-gray-900">
        Home
      </Link>
      <Link href="/products" className="text-gray-700 hover:text-gray-900">
        Products
      </Link>
      {session ? (
        <>
          <Link href="/cart" className="text-gray-700 hover:text-gray-900">
            Cart
          </Link>
          <span className="text-gray-700">Welcome, {session.user?.name}</span>
          <Button
            onClick={() => signOut()}
            variant="outline"
            size="sm"
          >
            Sign Out
          </Button>
        </>
      ) : (
        <>
          <Link href="/auth/login" className="text-gray-700 hover:text-gray-900">
            Login
          </Link>
          <Link href="/auth/register" className="text-gray-700 hover:text-gray-900">
            Register
          </Link>
        </>
      )}
    </nav>
  )
}
