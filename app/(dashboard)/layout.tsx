import { SidebarNav } from "@/components/ats/SidebarNav"
import { Topbar } from "@/components/ats/Topbar"
import { Footer } from "@/components/ats/Footer"

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-[auto,1fr]">
      <SidebarNav />
      <div className="flex min-h-screen flex-col">
        <Topbar />
        <main className="p-4 md:p-6 space-y-6 max-w-[1400px] w-full mx-auto">
          {children}
        </main>
        <Footer />
      </div>
    </div>
  )
}


