import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Wheat,
  HandCoins,
  Layers,
  Sun,
  Scissors,
  Package,
  ShoppingCart,
  ChefHat,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const menuItems = [
  { path: '/dashboard', label: '生产总览', icon: LayoutDashboard },
  { path: '/mixing', label: '原料配粉', icon: Wheat },
  { path: '/kneading', label: '和面醒面', icon: HandCoins },
  { path: '/racking', label: '上架盘条', icon: Layers },
  { path: '/drying', label: '晾晒拉伸', icon: Sun },
  { path: '/cutting', label: '下架切面', icon: Scissors },
  { path: '/packaging', label: '计量包装', icon: Package },
  { path: '/orders', label: '客户订单', icon: ShoppingCart },
];

interface SidebarProps {
  collapsed?: boolean;
}

export function Sidebar({ collapsed = false }: SidebarProps) {
  return (
    <aside
      className={cn(
        'h-screen bg-gradient-to-b from-stone-800 to-stone-900 text-white transition-all duration-300 flex flex-col',
        collapsed ? 'w-20' : 'w-64'
      )}
    >
      <div className="p-4 border-b border-stone-700/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-lg">
            <ChefHat className="w-6 h-6 text-white" />
          </div>
          {!collapsed && (
            <div>
              <h1 className="text-lg font-bold text-white">手工挂面厂</h1>
              <p className="text-xs text-stone-400">生产管理系统</p>
            </div>
          )}
        </div>
      </div>

      <nav className="flex-1 py-4 px-3 overflow-y-auto">
        <ul className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group',
                      isActive
                        ? 'bg-amber-500/20 text-amber-400 shadow-inner'
                        : 'text-stone-300 hover:bg-stone-700/50 hover:text-white'
                    )
                  }
                >
                  <Icon className="w-5 h-5 flex-shrink-0 transition-transform group-hover:scale-110" />
                  {!collapsed && <span className="text-sm font-medium">{item.label}</span>}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-stone-700/50">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white font-bold text-sm">
            师
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">李师傅</p>
              <p className="text-xs text-stone-400 truncate">一级挂面技师</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
