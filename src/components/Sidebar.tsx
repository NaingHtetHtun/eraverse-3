import { Link } from '@tanstack/react-router'
import {
  LayoutDashboard,
  BarChart,
  ShoppingCart,
  Package,
  FolderOpen,
  Key,
  Image as ImageIcon,
  CreditCard,
  Users,
  Settings,
  Shield,
  Star,
  LogOut,
  ShieldCheck,
} from 'lucide-react'
import { useAuthStore } from '../store/auth'

export function Sidebar() {
  const logout = useAuthStore((state) => state.logout)
  const user = useAuthStore((state) => state.user)

  const navGroups = [
    {
      label: 'OVERVIEW',
      items: [
        { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
        { name: 'Reports & Expenses', icon: BarChart, path: '/reports' },
      ],
    },
    {
      label: 'MANAGEMENT',
      items: [
        { name: 'Orders', icon: ShoppingCart, path: '/orders' },
        { name: 'Products', icon: Package, path: '/products' },
        { name: 'Categories', icon: FolderOpen, path: '/' },
        { name: 'Stock / Keys', icon: Key, path: '/stock' },
        { name: 'Banners', icon: ImageIcon, path: '/banners' },
        { name: 'Payment Methods', icon: CreditCard, path: '/payments' },
        { name: 'Agent Tiers', icon: Shield, path: '/agents' },
        { name: 'Customers', icon: Users, path: '/customers' },
        { name: 'Reviews', icon: Star, path: '/reviews' },
      ],
    },
    {
      label: 'SYSTEM',
      items: [
        { name: 'Staff & Admins', icon: Users, path: '/staff' },
        { name: 'Settings', icon: Settings, path: '/settings' },
      ],
    },
  ]

  return (
    <aside className="w-64 flex flex-col bg-card border-r border-border text-muted-foreground transition-all duration-300">
      {/* Brand */}
      <div className="h-16 flex items-center px-6 border-b border-border shrink-0">
        <div className="flex items-center gap-2">
          <div className="bg-primary rounded-md p-1.5 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-bold text-foreground tracking-wide">DMMM Admin</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 custom-scrollbar">
        {navGroups.map((group, _idx) => (
          <div key={group.label} className="mb-6">
            <h3 className="px-6 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
              {group.label}
            </h3>
            <ul className="space-y-1 px-3">
              {group.items.map((item) => {
                const Icon = item.icon
                return (
                  <li key={item.name}>
                    <Link
                      to={item.path}
                      className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors [&.active]:bg-primary/10 [&.active]:text-primary [&.active]:border-l-2 [&.active]:border-primary"
                    >
                      <Icon className="w-4 h-4 opacity-70" />
                      {item.name}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-border shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-muted flex flex-shrink-0 items-center justify-center text-sm font-medium text-foreground shadow-inner">
            {user?.username?.[0]?.toUpperCase() || 'A'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-foreground truncate">
              {user?.username === 'admin' ? 'Administrator' : user?.username || 'Guest'}
            </p>
            <p className="text-xs text-muted-foreground truncate">Logged in</p>
          </div>
          <button
            onClick={logout}
            className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors"
            title="Log out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  )
}
