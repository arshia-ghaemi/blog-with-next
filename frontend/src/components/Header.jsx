import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  const user = null; // later: { role: "ADMIN" | "USER" }

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="text-xl font-bold text-primary-900">
          MetaBlog
        </Link>

        <div className="flex items-center gap-x-3">
          <ThemeToggle />
          {user ? (
            <Link
              href={user.role === "ADMIN" ? "/admin" : "/profile"}
              className="btn btn--outline !py-2 text-sm"
            >
              {user.role === "ADMIN" ? "Admin Panel" : "Dashboard"}
            </Link>
          ) : (
            <Link href="/signin" className="btn btn--primary !py-2 text-sm">
              Login | Sign up
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}