import LogoutForm from "@/components/auth/client/logout-form";
import { Button } from "@/components/ui/button";
import { auth } from "@/lib/auth/auth";
import { authClient } from "@/lib/auth/auth-client";
import { cookies } from "next/headers";
import Link from "next/link";

export default async function Home() {

  const session = await auth.api.getSession({
    headers: {
      cookie: cookies().toString(),
    },
  })

  if (!session) {
    return (
      <div className="w-full h-screen flex justify-center items-center gap-2">
        <Button asChild size="sm" variant="outline" className="font-mono">
          <Link href="/login">Login</Link>
        </Button>
        <Button asChild size="sm" variant="outline" className="font-mono">
          <Link href="/sign-up">Sign Up</Link>
        </Button>
      </div>
    )
  }

  return (
    <>
      <div className="w-full h-screen flex justify-center items-center gap-2">
        {session == null ? (<>
          <Button asChild size="sm" variant="outline" className="font-mono">
            <Link href="/login">login</Link>
          </Button>
          <Button asChild size="sm" variant="outline" className="font-mono">
            <Link href="/sign-up">sign up</Link>
          </Button>
        </>) : (<>
          <h1 className="text-3xl font-bold">Welcome {session.user.name}!</h1>
          <LogoutForm/>
        </>)}


      </div>

    </>
  );
}



// "use client"
// import { Button } from "@/components/ui/button"
// import Link from "next/link"
// import LogoutForm from "@/components/auth/client/logout-form"
// import { useAuth } from "@/components/context/AuthContext"

// export default function Navbar() {
//   const { session } = useAuth()

//   return (
//     <>
//       <div className="w-full h-screen flex justify-center items-center gap-2">
//         {session == null ? (<>
//           <Button asChild size="sm" variant="outline" className="font-mono">
//             <Link href="/login">login</Link>
//           </Button>
//           <Button asChild size="sm" variant="outline" className="font-mono">
//             <Link href="/sign-up">sign up</Link>
//           </Button>
//         </>) : (<>
//           <h1 className="text-3xl font-bold">Welcome {session.user.name}!</h1>
//           <LogoutForm />
//         </>)}


//       </div>

//     </>
//   )
// }

