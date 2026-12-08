import Link from "next/link"
import { ClipboardList, Cctv, FileBarChart2, Shield, Users } from "lucide-react"
import AdminStatsOverview from "@/components/admin-dashboard/AdminStatsOverview"
import DashboardHotspotsMap from "@/components/admin-dashboard/DashboardHotspotsMap"
import DepartmentPerformanceList from "@/components/admin-dashboard/DepartmentPerformanceList"

const quickActions = [
  { href: "/admin/complaints", label: "Complaints", icon: ClipboardList },
  { href: "/admin/authorities", label: "Authorities", icon: Shield },
  { href: "/admin/workers", label: "Workers", icon: Users },
  { href: "/admin/reports", label: "Reports", icon: FileBarChart2 },
]

export default function AdminDashboardPage() {
  return (
    <div className="space-y-5 p-2 sm:p-4">
      <header className="flex flex-col gap-3 rounded-2xl border border-gray-200 bg-white px-5 py-4 shadow-sm dark:border-[#2a2a2a] dark:bg-[#1e1e1e] dark:shadow-none sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-lg font-bold tracking-tight text-gray-900 dark:text-white">
              Admin Command Overview
            </h1>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Live
            </span>
          </div>
          <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">
            Cross-department civic grievances, spatial hotspots, and resolution performance.
          </p>
        </div>

        <nav aria-label="Quick actions" className="flex flex-wrap items-center gap-2">
          {quickActions.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="inline-flex items-center gap-1.5 rounded-xl border border-gray-200 bg-gray-50 px-3 py-1.5 text-xs font-semibold text-gray-700 transition hover:border-[#C9A84C]/60 hover:bg-[#C9A84C]/10 hover:text-gray-900 dark:border-[#2a2a2a] dark:bg-[#161616] dark:text-gray-300 dark:hover:border-[#C9A84C]/50 dark:hover:text-white"
            >
              <Icon size={14} />
              {label}
            </Link>
          ))}
        </nav>
      </header>

      <AdminStatsOverview />

      <div className="grid gap-4 xl:grid-cols-[1.7fr_1fr]">
        <DashboardHotspotsMap />

        <div className="flex min-h-[420px] flex-col gap-4 xl:h-[520px]">
          <DepartmentPerformanceList />

          <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-[#2a2a2a] dark:bg-[#1e1e1e] dark:shadow-none">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                  Analytics &amp; Surveillance
                </p>
                <p className="mt-1 text-xs text-gray-600 dark:text-gray-400">
                  Inspect SLA breach reports or review automated CCTV detections.
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <Link
                  href="/admin/surveillance"
                  className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 px-3.5 py-2 text-xs font-semibold text-gray-700 transition hover:bg-gray-100 dark:border-[#2a2a2a] dark:text-gray-200 dark:hover:bg-[#2a2a2a]"
                >
                  <Cctv size={14} />
                  CCTV
                </Link>
                <Link
                  href="/admin/reports"
                  className="inline-flex items-center justify-center rounded-full bg-[#C9A84C] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#b2933f]"
                >
                  View Reports
                </Link>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
