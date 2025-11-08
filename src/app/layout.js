import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from 'next/link'

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Website bán hàng áo thun",
  description:
    "Cung cấp các áo thun nam, áo thu nữ, áo thun trẻ em với nhiều mẫu mã",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <header className="header">LetDiv</header>
        <nav className="nav">
          <Link href="/" className="nav-link">Home</Link>
          <Link href="/about" className="nav-link">About</Link>
          <Link href="/contact" className="nav-link">Contact</Link>
          <Link href="/dashboard" className="nav-link">Dashboard</Link>
        </nav>
        <main className="main-content">
          {children}
        </main>
        <footer className="footer">@2025 LetDiv Copyright</footer>
      </body>
    </html>
  );
}
