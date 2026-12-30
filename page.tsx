import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { GithubSignInForm } from "@/features/auth/components/github-sign-in-form";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to PR-Prahari with your GitHub account.",
};

type SignInPageProps = {
  searchParams: Promise<{ callbackUrl?: string; error?: string | string[] }>;
};

function firstParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function signInErrorMessage(error: string | undefined) {
  if (!error) {
    return null;
  }

  if (error === "access_denied") {
    return "GitHub sign-in was cancelled.";
  }

  return "GitHub sign-in did not complete. Try again.";
}

export default async function SignInPage({ searchParams }: SignInPageProps) {
  const params = await searchParams;
  const callbackUrl = firstParam(params.callbackUrl);
  const errorMessage = signInErrorMessage(firstParam(params.error));

  return (
    <Card>
      <CardHeader className="items-center text-center">
        <Link href="/" className="mb-1 flex flex-col items-center gap-2">
          <Image
            src="/logo2.svg"
            alt="PR-Prahari"
            width={80}
            height={80}
            preload
            className="h-16 w-auto object-contain"
          />
          <span className="font-heading text-sm font-medium text-foreground">
            PR-Prahari
          </span>
        </Link>
        <CardTitle className="text-xl">Sign in</CardTitle>
        <CardDescription>
          Continue with GitHub to review pull requests.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {errorMessage ? (
          <Alert variant="destructive">
            <AlertTitle>Sign-in failed</AlertTitle>
            <AlertDescription>{errorMessage}</AlertDescription>
          </Alert>
        ) : null}
        <GithubSignInForm callbackUrl={callbackUrl} />
        <Separator />
        <Alert>
          <AlertDescription>
            GitHub is used only to identify your account. You can revoke access
            anytime from GitHub settings.
          </AlertDescription>
        </Alert>
      </CardContent>
    </Card>
  );
}

export const instant = false;
