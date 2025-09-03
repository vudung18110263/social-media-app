
import { SignupForm } from "@/components/auth/signup-form"
import { AuthLayout } from "@/components/layout/auth-layout"
import { Toaster } from "sonner"

export default function SignupPage() {
  return (
    <>
      <AuthLayout>
        <SignupForm />
      </AuthLayout>
      <Toaster />
    </>
  )
}
