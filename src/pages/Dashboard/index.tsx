import { useAppStore } from '@/store/useAppStore';
import { StatCard } from '@/components/ui/StatCard';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { ProgressBar } from '@/components/ui/ProgressBar';
import {
  Wheat,
  HandCoins,
  Layers,
  Sun,
  Scissors,
  Package,
  TrendingUp,
  Clock,
  ArrowRight,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from 'recharts';

const weeklyProduction = [
  { day: '周一', 产量: 850, 良品率: 98 },
  { day: '周二', 产量: 920, 良品率: 97 },
  { day: '周三', 产量: 880, 良品率: 99 },
  { day: '周四', 产量: 950, 良品率: 96 },
  { day: '周五', 产量: 1020, 良品率: 98 },
  { day: '周六', 产量: 780, 良品率: 97 },
  { day: '周日', 产量: 650, 良品率: 99 },
];

const moistureData = [
  { time: '06:00', 含水率: 14.2 },
  { time: '08:00', 含水率: 13.8 },
  { time: '10:00', 含水率: 13.2 },
  { time: '12:00', 含水率: 12.9 },
  { time: '14:00', 含水率: 12.5 },
  { time: '16:00', 含水率: 13.1 },
  { time: '18:00', 含水率: 13.5 },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const { batches, orders } = useAppStore();

  const activeBatches = batches.filter((b) => b.status !== 'finished');
  const finishedToday = batches.filter(
    (b) => b.status === 'finished' && b.createdAt.includes('2026-06-16')
  ).length;
  const pendingOrders = orders.filter((o) => o.status === 'pending').length;
  const totalFlour = batches
    .filter((b) => b.createdAt.includes('2026-06-16'))
    .reduce((sum, b) => sum + b.flourAmount, 0);

  const quickActions = [
    { path: '/mixing', label: '开始配料', icon: Wheat, color: 'bg-amber-500' },
    { path: '/kneading', label: '和面醒面', icon: HandCoins, color: 'bg-orange-500' },
    { path: '/racking', label: '上架盘条', icon: Layers, color: 'bg-blue-500' },
    { path: '/drying', label: '晾晒管理', icon: Sun, color: 'bg-sky-500' },
    { path: '/cutting', label: '下架切面', icon: Scissors, color: 'bg-emerald-500' },
    { path: '/packaging', label: '计量包装', icon: Package, color: 'bg-purple-500' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="今日面粉用量"
          value={totalFlour}
          unit="公斤"
          change="较昨日 +12%"
          icon={Wheat}
          color="bg-gradient-to-br from-amber-400 to-amber-600"
        />
        <StatCard
          title="生产中批次"
          value={activeBatches.length}
          unit="批"
          icon={Clock}
          color="bg-gradient-to-br from-blue-400 to-blue-600"
        />
        <StatCard
          title="今日完成"
          value={finishedToday}
          unit="批"
          change="较昨日 +8%"
          icon={TrendingUp}
          color="bg-gradient-to-br from-emerald-400 to-emerald-600"
        />
        <StatCard
          title="待处理订单"
          value={pendingOrders}
          unit="单"
          icon={Package}
          color="bg-gradient-to-br from-purple-400 to-purple-600"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <Card.Header>
            <div className="flex items-center justify-between">
              <div>
                <Card.Title>本周产量趋势</Card.Title>
                <Card.Description>近7天挂面产量及良品率统计</Card.Description>
              </div>
              <Button variant="ghost" size="sm">
                查看详情 <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </Card.Header>
          <Card.Content>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyProduction}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f5f5f4" />
                  <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#78716c' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: '#78716c' }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#fff',
                      border: '1px solid #e7e5e4',
                      borderRadius: '8px',
                      boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                    }}
                  />
                  <Bar dataKey="产量" fill="#d97706" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card.Content>
        </Card>

        <Card>
          <Card.Header>
            <Card.Title>快捷操作</Card.Title>
            <Card.Description>快速进入各生产环节</Card.Description>
          </Card.Header>
          <Card.Content>
            <div className="grid grid-cols-3 gap-3">
              {quickActions.map((action) => {
                const Icon = action.icon;
                return (
                  <button
                    key={action.path}
                    onClick={() => navigate(action.path)}
                    className="flex flex-col items-center gap-2 p-3 rounded-xl bg-stone-50 hover:bg-stone-100 transition-all duration-200 group hover:-translate-y-0.5"
                  >
                    <div
                      className={`w-10 h-10 rounded-lg ${action.color} flex items-center justify-center text-white group-hover:scale-110 transition-transform`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-medium text-stone-600">{action.label}</span>
                  </button>
                );
              })}
            </div>
          </Card.Content>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <Card.Header>
            <div className="flex items-center justify-between">
              <div>
                <Card.Title>在制品批次</Card.Title>
                <Card.Description>当前正在生产中的批次列表</Card.Description>
              </div>
              <Button variant="outline" size="sm" onClick={() => navigate('/mixing')}>
                新建批次
              </Button>
            </div>
          </Card.Header>
          <Card.Content className="p-0">
            <div className="divide-y divide-stone-100">
              {activeBatches.slice(0, 5).map((batch) => (
                <div
                  key={batch.batchNo}
                  className="px-6 py-4 hover:bg-stone-50 transition-colors cursor-pointer"
                  onClick={() => navigate(`/${batch.status}`)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center">
                        <Wheat className="w-6 h-6 text-amber-600" />
                      </div>
                      <div>
                        <p className="font-medium text-stone-800">{batch.batchNo}</p>
                        <p className="text-sm text-stone-500">{batch.recipeName}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-sm text-stone-500">操作师傅</p>
                        <p className="font-medium text-stone-700">{batch.operator}</p>
                      </div>
                      <StatusBadge status={batch.status} />
                    </div>
                  </div>
                  <div className="mt-3">
                    <ProgressBar
                      value={getProgress(batch.status)}
                      color="amber"
                      showLabel
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card.Content>
        </Card>

        <Card>
          <Card.Header>
            <Card.Title>含水率监测</Card.Title>
            <Card.Description>今日挂面含水率变化</Card.Description>
          </Card.Header>
          <Card.Content>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={moistureData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f5f5f4" />
                  <XAxis dataKey="time" tick={{ fontSize: 11, fill: '#78716c' }} axisLine={false} tickLine={false} />
                  <YAxis domain={[10, 16]} tick={{ fontSize: 11, fill: '#78716c' }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#fff',
                      border: '1px solid #e7e5e4',
                      borderRadius: '8px',
                    }}
                    formatter={(value: number) => [`${value}%`, '含水率']}
                  />
                  <Line
                    type="monotone"
                    dataKey="含水率"
                    stroke="#d97706"
                    strokeWidth={2}
                    dot={{ fill: '#d97706', r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="bg-emerald-50 rounded-lg p-3 text-center">
                <p className="text-2xl font-bold text-emerald-600">12.5%</p>
                <p className="text-xs text-emerald-600">最低值</p>
              </div>
              <div className="bg-amber-50 rounded-lg p-3 text-center">
                <p className="text-2xl font-bold text-amber-600">14.2%</p>
                <p className="text-xs text-amber-600">最高值</p>
              </div>
            </div>
          </Card.Content>
        </Card>
      </div>
    </div>
  );
}

function getProgress(status: string): number {
  const progressMap: Record<string, number> = {
    mixing: 15,
    kneading: 30,
    racking: 45,
    drying: 65,
    cutting: 80,
    packaging: 92,
    finished: 100,
  };
  return progressMap[status] || 0;
}
