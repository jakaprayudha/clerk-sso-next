import { UserButton } from '@clerk/nextjs'

export default function Dashboard() {
  return (
    <div style={{ padding: 40 }}>
      <h1>Dashboard</h1>
      <UserButton afterSignOutUrl="/sign-in" />
    </div>
  )
}