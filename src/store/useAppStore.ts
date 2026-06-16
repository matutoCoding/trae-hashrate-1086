import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { ProductionBatch, CustomerOrder, BatchStatus, OrderStatus, Recipe } from '../types';
import { initialBatches, initialOrders, recipes } from '../data/mockData';

interface AppState {
  batches: ProductionBatch[];
  orders: CustomerOrder[];
  recipes: Recipe[];
  currentBatch: ProductionBatch | null;
  selectedOrder: CustomerOrder | null;

  setCurrentBatch: (batch: ProductionBatch | null) => void;
  setSelectedOrder: (order: CustomerOrder | null) => void;

  addBatch: (batch: ProductionBatch) => void;
  updateBatchStatus: (batchNo: string, status: BatchStatus) => void;
  updateBatch: (batchNo: string, updates: Partial<ProductionBatch>) => void;
  deleteBatch: (batchNo: string) => void;

  addOrder: (order: CustomerOrder) => void;
  updateOrderStatus: (orderNo: string, status: OrderStatus) => void;

  getBatchesByStatus: (status: BatchStatus) => ProductionBatch[];
  getOrdersByStatus: (status: OrderStatus) => CustomerOrder[];

  resetToInitial: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      batches: initialBatches,
      orders: initialOrders,
      recipes: recipes,
      currentBatch: null,
      selectedOrder: null,

      setCurrentBatch: (batch) => set({ currentBatch: batch }),
      setSelectedOrder: (order) => set({ selectedOrder: order }),

      addBatch: (batch) =>
        set((state) => ({
          batches: [batch, ...state.batches],
        })),

      updateBatchStatus: (batchNo, status) =>
        set((state) => ({
          batches: state.batches.map((b) =>
            b.batchNo === batchNo ? { ...b, status } : b
          ),
        })),

      updateBatch: (batchNo, updates) =>
        set((state) => ({
          batches: state.batches.map((b) =>
            b.batchNo === batchNo ? { ...b, ...updates } : b
          ),
        })),

      deleteBatch: (batchNo) =>
        set((state) => ({
          batches: state.batches.filter((b) => b.batchNo !== batchNo),
        })),

      addOrder: (order) =>
        set((state) => ({
          orders: [order, ...state.orders],
        })),

      updateOrderStatus: (orderNo, status) =>
        set((state) => ({
          orders: state.orders.map((o) =>
            o.orderNo === orderNo
              ? { ...o, status, shipDate: status === 'shipped' ? new Date().toLocaleString('zh-CN') : o.shipDate }
              : o
          ),
        })),

      getBatchesByStatus: (status) => get().batches.filter((b) => b.status === status),
      getOrdersByStatus: (status) => get().orders.filter((o) => o.status === status),

      resetToInitial: () =>
        set({
          batches: initialBatches,
          orders: initialOrders,
        }),
    }),
    {
      name: 'noodle-factory-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        batches: state.batches,
        orders: state.orders,
      }),
    }
  )
);
