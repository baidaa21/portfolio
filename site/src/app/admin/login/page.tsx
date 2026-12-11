import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { site } from "@/content/site";
import LoginForm from "./LoginForm";

export const dynamic = "force-dynamic";

export default async function LoginPage() {
  if (await isAdmin()) redirect("/admin");
  return (
    <div className="adm-login">
      <div className="adm-login-card">
        <span className="adm-mark" aria-hidden>UJ</span>
        <h1>Admin dashboard</h1>
        <p>{site.fullName} · inquiries from the contact form</p>
        <LoginForm />
      </div>
    </div>
  );
}
