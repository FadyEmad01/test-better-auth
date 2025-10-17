"use client"

import { Button } from "@/components/ui/button"
import { authClient } from "@/lib/auth/auth-client"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

export default function LogoutForm() {
  const router = useRouter()

  async function handleLogout() {
    try {
      await authClient.signOut()
      router.refresh()
    } catch (error) {
      toast.error("Unexpected error occurred")
    }
  }

  return (
    <Button
      size="sm"
      variant="destructive"
      onClick={handleLogout}
    >
      Logout
    </Button>
  )
}
