import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Home, Search } from "lucide-react"

export const metadata = {
  title: "Page Not Found - House Hunt",
}

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#F3F0FF] flex flex-col">
      {/* Top notification bar (matches landing page) */}
      <div className="bg-[#6B46C1] text-white text-center py-3 px-4">
        <span className="text-sm">
          Find your dream home with expert agents{" "}
          <Link href="/" className="underline font-medium">
            Download now
          </Link>
        </span>
      </div>

      {/* Header */}
      <header className="bg-white border-b border-gray-100 px-4 py-4 shadow-sm">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center">
            <img src="/logo.png" alt="House Hunt Logo" className="h-8 w-auto" />
          </Link>
        </div>
      </header>

      {/* 404 content */}
      <main className="flex-1 flex items-center justify-center px-4 py-16">
        <div className="max-w-xl mx-auto text-center space-y-6">
          <div className="w-24 h-24 bg-[#B8A9FF] rounded-full flex items-center justify-center mx-auto">
            <Search className="w-12 h-12 text-[#2D2D2D]" />
          </div>

          <h1 className="text-6xl md:text-7xl font-bold text-[#2D2D2D] leading-tight">404</h1>

          <h2 className="text-2xl md:text-3xl font-bold text-[#2D2D2D] leading-tight">
            This listing has moved out
          </h2>

          <p className="text-lg text-[#5A5A5A] leading-relaxed">
            The page you're looking for doesn't exist or may have been sold. Let's get you back
            to finding your dream home.
          </p>

          <div className="pt-2">
            <Link href="/">
              <Button className="bg-[#2D2D2D] hover:bg-[#1A1A1A] text-white font-semibold text-lg px-8 py-4 rounded-full inline-flex items-center space-x-2">
                <Home className="w-5 h-5" />
                <span>Back to House Hunt</span>
              </Button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}
