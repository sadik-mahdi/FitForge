'use client';

import {Description, Label, Radio, RadioGroup} from "@heroui/react";
import React, { useState } from 'react';
import { authClient } from '@/lib/auth-client';
import { Avatar, Button, Card, FieldError, Form, Input, TextField } from '@heroui/react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FcGoogle } from 'react-icons/fc';

export default function SignUpPage() {
  const router = useRouter();

  const [password, setPassword] = useState("");
  const [isPending, setIsPending] = useState(false);
  const [apiError, setApiError] = useState("");
  const [role, setRole] = useState("user");

  const getPasswordErrorMessage = (value) => {
    if (!value) return "";
    if (value.length < 6) return "Password must be at least 6 characters long.";
    if (!/[A-Z]/.test(value)) return "Password must contain at least one uppercase letter.";
    if (!/[a-z]/.test(value)) return "Password must contain at least one lowercase letter.";
    return "";
  };

  const passwordError = getPasswordErrorMessage(password);

  const onSubmit = async (e) => {
    e.preventDefault();

    if (passwordError) return;

    setIsPending(true);
    setApiError("");

    const formData = new FormData(e.currentTarget);
    const user = Object.fromEntries(formData.entries());

    console.log(user, user);

    const { data, error } = await authClient.signUp.email({
      name: user.name,
      email: user.email,
      image: user.image,
      password,
      role,
      callbackURL : "/",
    });

    console.log(data);
    console.log(error);

    if (error) {
      setApiError(error.message || "Signup failed");
      setIsPending(false);
      return;
    }

    setIsPending(false);
    router.push("/");
  };

  const handleGoogleSignIn = async () => {
    await authClient.signIn.social({
      provider: "google",
      callbackURL: "/", 
    });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 p-4 dark:bg-zinc-950">
      <Card className="w-full max-w-md p-6 shadow-xl border border-zinc-200/50 dark:border-zinc-800/50">
        <div className="flex flex-col items-center gap-2 text-center mb-6">
          <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Create an Account
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Enter your details to create your standard account
          </p>
        </div>

        <Label>Select Sign Up Role (Select One)</Label>
        <RadioGroup defaultValue="user" onChange={value => setRole(value)} name="role" className="mb-4 flex justify-center" orientation="horizontal" >
          <Radio selected value="user">
            <Radio.Content>
              <Radio.Control>
                <Radio.Indicator />
              </Radio.Control>
              User
            </Radio.Content>
          </Radio>
          <Radio value="trainer">
            <Radio.Content>
              <Radio.Control>
                <Radio.Indicator />
              </Radio.Control>
              Trainer
            </Radio.Content>
          </Radio>
          <Radio value="admin">
            <Radio.Content>
              <Radio.Control>
                <Radio.Indicator />
              </Radio.Control>
              Admin
            </Radio.Content>
          </Radio>
        </RadioGroup>

        {apiError && (
          <div className="mb-4 p-3 text-sm text-red-600 bg-red-50 dark:bg-red-950/30 dark:text-red-400 rounded-lg border border-red-200 dark:border-red-900/50">
            {apiError}
          </div>
        )}

        <Form onSubmit={onSubmit} className="flex flex-col gap-4">
          <TextField isRequired>
            <Label>Full Name</Label>
            <Input name="name" placeholder="John Doe" type="text" />
          </TextField>

          <TextField >
            <Label>Image URL</Label>
            <Input
              name="image"
              type="url"
              placeholder="https://example.com/profile.jpg"
            />
            <FieldError />
          </TextField>

          <TextField isRequired>
            <Label>Email</Label>
            <Input name="email" placeholder="you@example.com" type="email" />
          </TextField>

          <TextField isRequired isInvalid={!!passwordError}>
            <Label>Password</Label>
            <Input
              name="password"
              placeholder="••••••••"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <FieldError>{passwordError}</FieldError>
            <span className="text-xs text-zinc-400 mt-1 block">
              Min. 6 characters, 1 uppercase, 1 lowercase letter
            </span>
          </TextField>

          <Button
            type="submit"
            color="primary"
            className="w-full mt-2"
            isLoading={isPending}
            isDisabled={!!passwordError}
          >
            Sign Up
          </Button>

          <div className="flex items-center my-2 w-full">
            <div className="flex-1 border-t border-zinc-200 dark:border-zinc-800"></div>
            <span className="px-3 text-xs font-bold uppercase text-zinc-400 tracking-wider">OR</span>
            <div className="flex-1 border-t border-zinc-200 dark:border-zinc-800"></div>
          </div>

          <Button 
            type="button"
            onPress={handleGoogleSignIn}
            variant="outline"
            className="w-full border-zinc-200 text-zinc-700 font-medium hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900 gap-3"
          >
            <FcGoogle className="text-lg" /> Sign Up with Google
          </Button>

          <p className="text-sm text-zinc-600 dark:text-zinc-400 font-medium mt-1 text-center">
            Already have an account?{" "}
            <Link
              href="/auth/login"
              className="text-white font-bold hover:underline "
            >
              Log in here
            </Link>
          </p>
        </Form>
      </Card>
    </div>
  );
}