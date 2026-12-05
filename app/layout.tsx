import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import ThemeToggle from "@/components/ThemeToggle";

const font = Plus_Jakarta_Sans({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Saifuddin Khan | Backend Developer",
  description: "Portfolio of Your Name, a full stack developer.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${font.className} h-full antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try { const t = localStorage.getItem('theme') || 'dark'; document.documentElement.setAttribute('data-theme', t); } catch (e) {}`,
          }}
        />
      </head>

      <body className="flex">
        <Sidebar />

        {/* pt-14 leaves room for the mobile top bar (removed on large screens) */}
        <main className="flex min-h-screen min-w-0 flex-1 flex-col pt-14 lg:pt-0">
          <div className="flex-1">{children}</div>

          <footer className="py-10 text-center text-sm opacity-70">
            <p>© 2026 Saifuddin Khan</p>
            <p className="mt-1">
              Developed by <strong>Saifuddin Khan</strong>
            </p>
          </footer>
        </main>

        {/* sits inside the mobile top bar on phones, top-right on large screens */}
        <div className="fixed right-3 top-1.5 z-50 lg:right-5 lg:top-5">
          <ThemeToggle />
        </div>
      </body>
    </html>
  );
}