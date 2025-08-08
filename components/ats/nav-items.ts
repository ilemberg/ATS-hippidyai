import { LayoutDashboard, Briefcase, Users, GitBranch, Calendar, FileText, BarChart3, Settings } from "lucide-react"

export const navItems = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Jobs", href: "/jobs", icon: Briefcase },
  { name: "Candidates", href: "/candidates", icon: Users },
  { name: "Pipelines", href: "/pipelines", icon: GitBranch },
  { name: "Interviews", href: "/interviews", icon: Calendar },
  { name: "Offers", href: "/offers", icon: FileText },
  { name: "Reports", href: "/reports", icon: BarChart3 },
  { name: "Settings", href: "/settings", icon: Settings },
]

export type NavItem = typeof navItems[number]


