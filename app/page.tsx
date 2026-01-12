import { SignedIn, SignedOut } from '@clerk/nextjs'
import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-4">
      <SignedOut>
        <h1>Welcome</h1>
        <Link href="/sign-in">Login</Link>
      </SignedOut>

      <SignedIn>
        <Link href="/dashboard">Go to Dashboard</Link>
      </SignedIn>
    </main>
  )
}