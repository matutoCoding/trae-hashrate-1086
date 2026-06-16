export type BatchStatus =
  | 'mixing'
  | 'kneading'
  | 'racking'
  | 'drying'
  | 'cutting'
  | 'packaging'
  | 'finished';

export interface ProductionBatch {
  batchNo: string;
  recipeId: string;
  recipeName: string;
  status: BatchStatus;
  createdAt: string;
  operator: string;
  flourType?: string;
  flourAmount: number;
  saltAmount: number;
  waterAmount: number;
  kneadingMinutes?: number;
  restingMinutes?: number;
  temperature?: number;
  rackCount?: number;
  sticksPerRack?: number;
  assignedRacks?: number[];
  environment?: 'indoor' | 'outdoor';
  dryingTemp?: number;
  dryingHumidity?: number;
  dryingHours?: number;
  dryingProgress?: number;
  isHollow?: boolean;
  lengthCm?: number;
  totalPieces?: number;
  packageWeight?: number;
  packageCount?: number;
  moistureRate?: number;
  expireDate?: string;
}

export interface Recipe {
  id: string;
  name: string;
  flourType: string;
  saltRatio: number;
  waterRatio: number;
  kneadingMinutes: number;
  restingMinutes: number;
  description: string;
}

export interface MixingRecord {
  id: string;
  batchNo: string;
  flourAmount: number;
  saltAmount: number;
  waterAmount: number;
  startTime: string;
  operator: string;
}

export interface DryingRecord {
  id: string;
  batchNo: string;
  environment: string;
  temperature: number;
  humidity: number;
  dryingHours: number;
  isHollow: boolean;
  checkTime: string;
}

export interface QualityCheck {
  id: string;
  batchNo: string;
  checkType: string;
  result: 'pass' | 'fail' | 'pending';
  inspector: string;
  checkTime: string;
  remarks?: string;
}

export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'completed';

export interface OrderItem {
  id: string;
  productName: string;
  spec: string;
  quantity: number;
  unitPrice: number;
}

export interface CustomerOrder {
  orderNo: string;
  customerName: string;
  phone: string;
  address: string;
  status: OrderStatus;
  totalAmount: number;
  orderDate: string;
  shipDate?: string;
  items: OrderItem[];
  remarks?: string;
}

export interface StatCardData {
  title: string;
  value: string | number;
  unit?: string;
  change?: string;
  icon: string;
  color: string;
}

export const statusLabels: Record<BatchStatus, string> = {
  mixing: '配料中',
  kneading: '和面醒面中',
  racking: '上架盘条中',
  drying: '晾晒拉伸中',
  cutting: '下架切面中',
  packaging: '计量包装中',
  finished: '已完成',
};

export const statusColors: Record<BatchStatus, string> = {
  mixing: 'bg-amber-100 text-amber-700',
  kneading: 'bg-orange-100 text-orange-700',
  racking: 'bg-blue-100 text-blue-700',
  drying: 'bg-sky-100 text-sky-700',
  cutting: 'bg-emerald-100 text-emerald-700',
  packaging: 'bg-purple-100 text-purple-700',
  finished: 'bg-green-100 text-green-700',
};

export const orderStatusLabels: Record<OrderStatus, string> = {
  pending: '待处理',
  processing: '处理中',
  shipped: '已发货',
  completed: '已完成',
};

export const orderStatusColors: Record<OrderStatus, string> = {
  pending: 'bg-yellow-100 text-yellow-700',
  processing: 'bg-blue-100 text-blue-700',
  shipped: 'bg-purple-100 text-purple-700',
  completed: 'bg-green-100 text-green-700',
};
