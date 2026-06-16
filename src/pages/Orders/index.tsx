import { useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { StatusBadge } from '@/components/ui/StatusBadge';
import {
  ShoppingCart,
  User,
  Phone,
  MapPin,
  Calendar,
  Package,
  Truck,
  CheckCircle2,
  Plus,
  Eye,
  Clock,
  X,
  ChevronRight,
} from 'lucide-react';
import type { OrderStatus } from '@/types';

const statusFilters: { label: string; status: OrderStatus | 'all' }[] = [
  { label: '全部', status: 'all' },
  { label: '待处理', status: 'pending' },
  { label: '处理中', status: 'processing' },
  { label: '已发货', status: 'shipped' },
  { label: '已完成', status: 'completed' },
];

export default function Orders() {
  const { orders, updateOrderStatus } = useAppStore();
  const [filter, setFilter] = useState<OrderStatus | 'all'>('all');
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null);
  const [showDetail, setShowDetail] = useState(false);

  const filteredOrders = filter === 'all'
    ? orders
    : orders.filter((o) => o.status === filter);

  const selected = orders.find((o) => o.orderNo === selectedOrder);

  const handleViewDetail = (orderNo: string) => {
    setSelectedOrder(orderNo);
    setShowDetail(true);
  };

  const handleShip = (orderNo: string) => {
    updateOrderStatus(orderNo, 'shipped');
  };

  const handleComplete = (orderNo: string) => {
    updateOrderStatus(orderNo, 'completed');
  };

  const orderCounts = {
    all: orders.length,
    pending: orders.filter((o) => o.status === 'pending').length,
    processing: orders.filter((o) => o.status === 'processing').length,
    shipped: orders.filter((o) => o.status === 'shipped').length,
    completed: orders.filter((o) => o.status === 'completed').length,
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center">
            <ShoppingCart className="w-6 h-6 text-indigo-600" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-stone-800">客户订单</h2>
            <p className="text-sm text-stone-500">订单管理与发货跟踪</p>
          </div>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          新建订单
        </Button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {statusFilters.map((item) => (
          <button
            key={item.status}
            onClick={() => setFilter(item.status)}
            className={`p-4 rounded-xl border-2 transition-all text-left ${
              filter === item.status
                ? 'border-indigo-500 bg-indigo-50'
                : 'border-stone-200 hover:border-stone-300 bg-white'
            }`}
          >
            <p className="text-2xl font-bold text-stone-800">
              {orderCounts[item.status as keyof typeof orderCounts]}
            </p>
            <p className="text-sm text-stone-500 mt-1">{item.label}订单</p>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {filteredOrders.map((order) => (
            <Card key={order.orderNo} hover className="cursor-pointer" onClick={() => handleViewDetail(order.orderNo)}>
              <Card.Content className="p-5">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white">
                      <Package className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="flex items-center gap-3">
                        <h3 className="font-bold text-stone-800">{order.orderNo}</h3>
                        <StatusBadge status={order.status} type="order" />
                      </div>
                      <p className="text-sm text-stone-500 mt-1">{order.customerName}</p>
                      <p className="text-sm text-stone-400 mt-0.5 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {order.orderDate}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-stone-800">¥{order.totalAmount.toFixed(2)}</p>
                    <p className="text-sm text-stone-500">{order.items.length} 种商品</p>
                    <Button size="sm" variant="ghost" className="mt-2">
                      查看详情 <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-stone-100">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm text-stone-500">
                      <span className="flex items-center gap-1">
                        <Phone className="w-4 h-4" />
                        {order.phone}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {order.address.slice(0, 15)}...
                      </span>
                    </div>
                    <div className="flex gap-2">
                      {order.status === 'pending' && (
                        <Button
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            updateOrderStatus(order.orderNo, 'processing');
                          }}
                        >
                          开始处理
                        </Button>
                      )}
                      {order.status === 'processing' && (
                        <Button
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleShip(order.orderNo);
                          }}
                        >
                          <Truck className="w-4 h-4 mr-1" />
                          发货
                        </Button>
                      )}
                      {order.status === 'shipped' && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleComplete(order.orderNo);
                          }}
                        >
                          <CheckCircle2 className="w-4 h-4 mr-1" />
                          确认收货
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </Card.Content>
            </Card>
          ))}
        </div>

        <div>
          <Card>
            <Card.Header>
              <Card.Title>订单统计</Card.Title>
              <Card.Description>本月订单数据概览</Card.Description>
            </Card.Header>
            <Card.Content>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-stone-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-yellow-100 flex items-center justify-center">
                      <Clock className="w-4 h-4 text-yellow-600" />
                    </div>
                    <span className="text-sm text-stone-600">待处理</span>
                  </div>
                  <span className="font-bold text-yellow-600">{orderCounts.pending}</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-stone-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
                      <Package className="w-4 h-4 text-blue-600" />
                    </div>
                    <span className="text-sm text-stone-600">处理中</span>
                  </div>
                  <span className="font-bold text-blue-600">{orderCounts.processing}</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-stone-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center">
                      <Truck className="w-4 h-4 text-purple-600" />
                    </div>
                    <span className="text-sm text-stone-600">已发货</span>
                  </div>
                  <span className="font-bold text-purple-600">{orderCounts.shipped}</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-stone-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    </div>
                    <span className="text-sm text-stone-600">已完成</span>
                  </div>
                  <span className="font-bold text-emerald-600">{orderCounts.completed}</span>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-stone-100">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-stone-500">本月总金额</span>
                  <span className="text-2xl font-bold text-stone-800">
                    ¥{orders.reduce((sum, o) => sum + o.totalAmount, 0).toFixed(2)}
                  </span>
                </div>
              </div>
            </Card.Content>
          </Card>
        </div>
      </div>

      {showDetail && selected && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50 p-4 animate-fadeIn">
          <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-hidden animate-slideUp">
            <div className="p-6 border-b border-stone-100 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-stone-800">{selected.orderNo}</h3>
                <StatusBadge status={selected.status} type="order" className="mt-1" />
              </div>
              <button
                onClick={() => setShowDetail(false)}
                className="p-2 hover:bg-stone-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-stone-500" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto max-h-[60vh]">
              <div className="space-y-4">
                <div className="bg-stone-50 rounded-xl p-4">
                  <h4 className="font-medium text-stone-800 mb-3 flex items-center gap-2">
                    <User className="w-4 h-4" />
                    客户信息
                  </h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-stone-500">客户名称</span>
                      <span className="text-stone-800 font-medium">{selected.customerName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-stone-500">联系电话</span>
                      <span className="text-stone-800">{selected.phone}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-stone-500">收货地址</span>
                      <span className="text-stone-800 text-right max-w-[200px]">{selected.address}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-stone-50 rounded-xl p-4">
                  <h4 className="font-medium text-stone-800 mb-3 flex items-center gap-2">
                    <Package className="w-4 h-4" />
                    商品明细
                  </h4>
                  <div className="space-y-3">
                    {selected.items.map((item) => (
                      <div key={item.id} className="flex items-center justify-between pb-2 border-b border-stone-200 last:border-0 last:pb-0">
                        <div>
                          <p className="text-sm font-medium text-stone-800">{item.productName}</p>
                          <p className="text-xs text-stone-500">{item.spec}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium text-stone-800">¥{item.unitPrice}</p>
                          <p className="text-xs text-stone-500">x {item.quantity}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {selected.remarks && (
                  <div className="bg-amber-50 rounded-xl p-4">
                    <h4 className="font-medium text-amber-800 mb-2">备注</h4>
                    <p className="text-sm text-amber-700">{selected.remarks}</p>
                  </div>
                )}

                <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-4">
                  <div className="flex justify-between items-center">
                    <span className="text-stone-600">订单总额</span>
                    <span className="text-2xl font-bold text-stone-800">
                      ¥{selected.totalAmount.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center mt-2 text-sm">
                    <span className="text-stone-500">下单时间</span>
                    <span className="text-stone-600">{selected.orderDate}</span>
                  </div>
                  {selected.shipDate && (
                    <div className="flex justify-between items-center mt-1 text-sm">
                      <span className="text-stone-500">发货时间</span>
                      <span className="text-stone-600">{selected.shipDate}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-stone-100 bg-stone-50 flex gap-3">
              <Button variant="outline" className="flex-1" onClick={() => setShowDetail(false)}>
                关闭
              </Button>
              {selected.status === 'pending' && (
                <Button className="flex-1" onClick={() => {
                  updateOrderStatus(selected.orderNo, 'processing');
                }}>
                  开始处理
                </Button>
              )}
              {selected.status === 'processing' && (
                <Button className="flex-1" onClick={() => {
                  handleShip(selected.orderNo);
                }}>
                  <Truck className="w-4 h-4 mr-2" />
                  确认发货
                </Button>
              )}
              {selected.status === 'shipped' && (
                <Button variant="outline" className="flex-1" onClick={() => {
                  handleComplete(selected.orderNo);
                }}>
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  确认收货
                </Button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
