import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign In — Qeist",
  description: "Sign in to your Qeist account.",
};

export default function SignInLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
