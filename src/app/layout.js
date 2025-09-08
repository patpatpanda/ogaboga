import "./globals.css";
import Link from "next/link";
import AuthStatus from "@/components/AuthStatus";
import LogoutButton from "@/components/LogoutButton";

export const metadata = {
  title: "ConsultFeedback",
  description: "Feedback flöde mellan konsult, kund och arbetsgivare",
};

export default function RootLayout({ children }) {
  return (
    <html lang="sv">
      <body className="min-h-screen bg-black text-white">
        <header className="border-b border-zinc-800">
          <div className="max-w-5xl mx-auto flex items-center justify-between p-4 gap-4">
            <nav className="flex items-center gap-6">
              <Link href="/" className="font-semibold">ConsultFeedback</Link>
              <Link href="/engagements">Engagements</Link>
              <Link href="/consultant">Consultant</Link>
              <Link href="/customer">Customer</Link>
              <Link href="/employer">Employer</Link>
            </nav>
            <div className="flex items-center gap-3">
              {/* Visar e-post/roller om inloggad, annars länk till /login */}
              <AuthStatus />
              {/* Logga ut-knapp (POST /api/Auth/logout) */}
              <LogoutButton />
            </div>
          </div>
        </header>

        <main className="max-w-5xl mx-auto p-6">{children}</main>
      </body>
    </html>
  );
}
