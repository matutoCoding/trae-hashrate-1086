import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { cn } from '@/lib/utils';

const pageTitles: Record<string, { title: string; subtitle: string }> = {
  '/dashboard': { title: '生产总览', subtitle: '实时监控生产进度与质量数据' },
  '/mixing': { title: '原料配粉', subtitle: '面粉配比与盐量计算' },
  '/kneading': { title: '和面醒面', subtitle: '和面与醒面工艺管理' },
  '/racking': { title: '上架盘条', subtitle: '搓条盘条与面架管理' },
  '/drying': { title: '晾晒拉伸', subtitle: '晾晒控湿与空心成型' },
  '/cutting': { title: '下架切面', subtitle: '下架收面与定尺切段' },
  '/packaging': { title: '计量包装', subtitle: '称重包装与批次管理' },
  '/orders': { title: '客户订单', subtitle: '订单管理与发货跟踪' },
};

export function MainLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  const pageInfo = pageTitles[location.pathname] || { title: '挂面厂管理', subtitle: '' };

  return (
    <div className="flex h-screen bg-stone-50 overflow-hidden">
      <div className="hidden md:block">
        <Sidebar collapsed={collapsed} />
      </div>

      <div className="flex-1 flex flex-col min-w-0">
        <Header
          title={pageInfo.title}
          subtitle={pageInfo.subtitle}
          onMenuClick={() => setCollapsed(!collapsed)}
        />

        <main
          className={cn(
            'flex-1 overflow-auto p-6 transition-all duration-300',
            'animate-fadeIn'
          )}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}
