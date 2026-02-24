import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function LandingPage() {
  return (
    <div className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-muted">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1596497352213-584fd17470c1?q=80&w=2070&auto=format&fit=crop"
          alt="Lanny Jaya Landscape"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-6 text-center text-white px-4">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tighter sm:text-6xl">
            SIMTARU
          </h1>
          <p className="text-xl font-medium text-white/80 max-w-[600px]">
            Sistem Informasi Tata Ruang Kabupaten Lanny Jaya
          </p>
        </div>

        <Button size="lg" className="h-12 px-8 text-lg font-semibold" asChild>
          <Link href="/login">Masuk ke Aplikasi</Link>
        </Button>
      </div>

      {/* Footer / Credit */}
      <div className="absolute bottom-4 left-0 right-0 z-10 text-center text-sm text-white/60">
        &copy; {new Date().getFullYear()} Pemerintah Kabupaten Lanny Jaya
      </div>
    </div>
  )
}
