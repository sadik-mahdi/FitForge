'use client';

import { useState } from "react";
import { Link, Button, Avatar } from "@heroui/react";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation"; // Imported for safe navigation

function Navbar() {
  const router = useRouter(); 
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const { data: session } = authClient.useSession();
  const user = session?.user;

  const handleSignOut = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          window.location.href = "/";
        }
      }
    });
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-default-200 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto">
        <header className="flex h-16 items-center justify-between px-4 lg:px-6">

          <div className="flex items-center gap-3">
            <Button
              isIconOnly
              variant="light"
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </Button>

            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white font-bold">
                F
              </div>
              <span className="text-xl font-bold text-primary">
                ForgeFit
              </span>
            </Link>
          </div>

          <ul className="hidden md:flex items-center gap-8">
            <li><Link href="/" color="foreground">Home</Link></li>
            <li><Link href="/classes" color="foreground">All Classes</Link></li>
            <li><Link href="/forum" color="foreground">Community Forum</Link></li>
            {user && (
              <li><Link href="/dashboard" color="foreground">Dashboard</Link></li>
            )}
          </ul>

          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <>
                <Avatar src={user.image || undefined} size="sm" name={user.name} />
                <Button color="danger" variant="flat" onPress={handleSignOut}>
                  Logout
                </Button>
              </>
            ) : (
              <Button color="primary" onPress={() => router.push("/auth/login")}>
                Login
              </Button>
            )}
          </div>
        </header>

        {isMenuOpen && (
          <div className="border-t border-default-200 md:hidden">
            <ul className="flex flex-col gap-2 p-4">
              <li><Link href="/" className="py-2">Home</Link></li>
              <li><Link href="/classes" className="py-2">All Classes</Link></li>
              <li><Link href="/forum" className="py-2">Community Forum</Link></li>
              {user && (
                <li><Link href="/dashboard" className="py-2">Dashboard</Link></li>
              )}

              <div className="mt-4 border-t pt-4">
                {user ? (
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar src={user.image || undefined} size="sm" name={user.name} />
                      <span>{user.name}</span>
                    </div>
                    <Button size="sm" color="danger" variant="flat" onPress={handleSignOut}>
                      Logout
                    </Button>
                  </div>
                ) : (
                  /* Fixed mobile routing target and redirect action */
                  <Button color="primary" className="w-full" onPress={() => router.push("/auth/login")}>
                    Login
                  </Button>
                )}
              </div>
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;