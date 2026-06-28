"use client";

import React, { useState } from "react";
import { Form, Input, Button, Card, Description, TextField, Label, FieldError } from "@heroui/react";
import { authClient } from "@/lib/auth-client"; 
import { Check } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const GoogleIcon = () => (
  <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24">
    <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
    <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
    <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
    <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
  </svg>
);

export default function LoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [isPending, setIsPending] = useState(false);
  const [apiError, setApiError] = useState("");

  const getCallbackURL = () => {
    if (typeof window !== "undefined") {
      const searchParams = new URLSearchParams(window.location.search);
      return searchParams.get("callbackUrl") || "/";
    }
    return "/";
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setIsPending(true);
    setApiError("");

    const formData = new FormData(e.currentTarget);
    const email = formData.get("email");

    const { data, error } = await authClient.signIn.email({
      email,
      password,
      callbackURL: getCallbackURL(),
      dontRedirect: true,
    });

    if (data) {
      router.push(getCallbackURL());
    }

    if (error) {
      setApiError(error.message || "Invalid email or password.");
      setIsPending(false);
    }
  };

  const handleGoogleLogin = async () => {
    await authClient.signIn.social({
      provider: "google",
      callbackURL: getCallbackURL(),
    });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 p-4 dark:bg-zinc-950">
      <Card className="w-full max-w-md p-6 shadow-xl border border-zinc-200/50 dark:border-zinc-800/50">
        <div className="flex flex-col items-center gap-2 text-center mb-6">
          <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Welcome Back
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Sign in to your account to continue
          </p>
        </div>

        {apiError && (
          <div className="mb-4 p-3 text-sm text-red-600 bg-red-50 dark:bg-red-950/30 dark:text-red-400 rounded-lg border border-red-200 dark:border-red-900/50">
            {apiError}
          </div>
        )}

        <Button
          type="button"
          variant="outline"
          className="w-full border-zinc-200 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900"
          onPress={handleGoogleLogin}
        >
          <GoogleIcon />
          Continue with Google
        </Button>

        <div className="flex items-center my-5 w-full">
          <div className="flex-1 border-t border-zinc-200 dark:border-zinc-800" />
          <span className="text-xs text-zinc-400 px-3 uppercase tracking-wider">
            Or secure login
          </span>
          <div className="flex-1 border-t border-zinc-200 dark:border-zinc-800" />
        </div>

        <Form onSubmit={handleLoginSubmit} className="flex flex-col gap-4">
          <TextField
            isRequired
            type="email"
            validate={(value) => {
              if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
                return "Please enter a valid email address";
              }
              return "";
            }}
          >
            <Label>Email</Label>
            <Input
              name="email"
              placeholder="you@example.com"
              type="email"
            />
            <FieldError />
          </TextField>

          <TextField
            isRequired
            type="password"
            validate={(value) => {
              if (value.length < 8) {
                return "Password must be at least 8 characters";
              }
              if (!/[A-Z]/.test(value)) {
                return "Password must contain at least one uppercase letter";
              }
              return "";
            }}
          >
            <Label>Password</Label>
            <Input
              name="password"
              placeholder="••••••••"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <Description className="text-zinc-400 text-[11px] mt-0.5">
              Must be at least 8 characters with 1 uppercase and 1 number
            </Description>
            <FieldError />
          </TextField>

          <Button
            type="submit"
            color="primary"
            className="w-full mt-2"
            isLoading={isPending}
          >
            <Check size={18} />
            Log In
          </Button>

          <p className="text-sm text-zinc-600 dark:text-zinc-400 font-medium mt-1 text-center">
            Do not have an account?{" "}
            <Link
              href="/auth/signup"
              className="font-bold text-white hover:underline "
            >
              Register here
            </Link>
          </p>
        </Form>
      </Card>
    </div>
  );
}