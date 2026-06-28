'use client';

import { useState } from "react";
import {
  Link,
  Button,
  Avatar
} from "@heroui/react";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Demo Auth State
  const user = {
    name: "Sadik",
    photoURL: "https://i.pravatar.cc/150?img=12",
    role: "member",
  };

  // const user = null; // Test unauthenticated state

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-default-200 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto">
        <header className="flex h-16 items-center justify-between px-4 lg:px-6">

          {/* Logo & Brand */}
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
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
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

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-8">
            <li>
              <Link href="/" color="foreground">
                Home
              </Link>
            </li>

            <li>
              <Link href="/classes" color="foreground">
                All Classes
              </Link>
            </li>

            <li>
              <Link href="/forum" color="foreground">
                Community Forum
              </Link>
            </li>

            {user && (
              <li>
                <Link href="/dashboard" color="foreground">
                  Dashboard
                </Link>
              </li>
            )}
          </ul>

          {/* Right Side */}
          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <>
                <Avatar
                  src={user.photoURL}
                  size="sm"
                  name={user.name}
                />

                <Button
                  color="danger"
                  variant="flat"
                >
                  Logout
                </Button>
              </>
            ) : (
              <Button
                as={Link}
                href="/login"
                color="primary"
              >
                Login
              </Button>
            )}
          </div>
        </header>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="border-t border-default-200 md:hidden">
            <ul className="flex flex-col gap-2 p-4">

              <li>
                <Link href="/" className="py-2">
                  Home
                </Link>
              </li>

              <li>
                <Link href="/classes" className="py-2">
                  All Classes
                </Link>
              </li>

              <li>
                <Link href="/forum" className="py-2">
                  Community Forum
                </Link>
              </li>

              {user && (
                <li>
                  <Link href="/dashboard" className="py-2">
                    Dashboard
                  </Link>
                </li>
              )}

              <div className="mt-4 border-t pt-4">

                {user ? (
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar
                        src={user.photoURL}
                        size="sm"
                      />
                      <span>{user.name}</span>
                    </div>

                    <Button
                      size="sm"
                      color="danger"
                      variant="flat"
                    >
                      Logout
                    </Button>
                  </div>
                ) : (
                  <Button
                    as={Link}
                    href="/login"
                    color="primary"
                    className="w-full"
                  >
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