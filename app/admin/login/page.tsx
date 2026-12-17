import type { Metadata } from "next";
import { LoginForm } from "@/app/admin/login/LoginForm";

export const metadata: Metadata = { title: "Operator sign in" };

export default function AdminLoginPage() {
  return (
    <article className="card mx-auto max-w-sm p-6 shadow-lift sm:p-8">
      <h1 className="h3">Operator sign in</h1>
      <LoginForm />
    </article>
  );
}
