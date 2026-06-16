import { useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { StatusBadge } from '@/components/ui/StatusBadge';
import {
  Package,
  Scale,
  Droplets,
  Calendar,
  CheckCircle2,
  Clock,
  Hash,
  BarChart3,
  QrCode,
  AlertTriangle,
} from 'lucide-react';

const packageSizes = [
  { label: '200g装', weight: 200 },
  { label: '400g装', weight: 400 },
  { label: '500g装', weight: 500 },
  { label: '1000g装', weight: 1000 },
];

export default function Packaging() {
  const { batches, updateBatch, updateBatchStatus } = useAppStore();
  const [selectedBatch, setSelectedBatch] = useState<string | null>(null);
  const [packageWeight, setPackageWeight] = useState(500);
  const [moistureRate, setMoistureRate] = useState(13.5);
  const [packageCount, setPackageCount] = useState(0);

  const packagingBatches = batches.filter((b) => b.status === 'packaging');
  const selected = batches.find((b) => b.batchNo === selectedBatch);

  const handleSelectBatch = (batchNo: string) => {
    setSelectedBatch(batchNo);
    setPackageCount(0);
  };

  const calculateExpireDate = () => {
    const date = new Date();
    date.setMonth(date.getMonth() + 6);
    return date.toLocaleDateString('zh-CN');
  };

  const generateBatchNo = () => {
    return selected?.batchNo || 'GM20260616001';
  };

  const totalWeight = () => {
    return (packageCount * packageWeight) / 1000;
  };

  const handleComplete = () => {
    if (selectedBatch) {
      updateBatch(selectedBatch, {
        packageWeight,
        packageCount,
        moistureRate,
        expireDate: calculateExpireDate(),
      });
      updateBatchStatus(selectedBatch, 'finished');
      setSelectedBatch(null);
    }
  };

  const isMoistureNormal = moistureRate >= 12 && moistureRate <= 14.5;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center">
          <Package className="w-6 h-6 text-purple-600" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-stone-800">计量包装</h2>
          <p className="text-sm text-stone-500">按重量包装、含水率检测、保质批次管理</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <Card.Content className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                <Package className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-stone-500">待包装批次</p>
                <p className="text-2xl font-bold text-stone-800">{packagingBatches.length}</p>
              </div>
            </div>
          </Card.Content>
        </Card>
        <Card>
          <Card.Content className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                <Scale className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-stone-500">今日包装量</p>
                <p className="text-2xl font-bold text-stone-800">320 <span className="text-sm font-normal">包</span></p>
              </div>
            </div>
          </Card.Content>
        </Card>
        <Card>
          <Card.Content className="p-4">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${isMoistureNormal ? 'bg-emerald-100' : 'bg-red-100'}`}>
                <Droplets className={`w-5 h-5 ${isMoistureNormal ? 'text-emerald-600' : 'text-red-600'}`} />
              </div>
              <div>
                <p className="text-sm text-stone-500">平均含水率</p>
                <p className={`text-2xl font-bold ${isMoistureNormal ? 'text-emerald-600' : 'text-red-600'}`}>
                  {moistureRate}%
                </p>
              </div>
            </div>
          </Card.Content>
        </Card>
        <Card>
          <Card.Content className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
                <Calendar className="w-5 h-5 text-amber-600" />
              </div>
              <div>
                <p className="text-sm text-stone-500">今日完成批次</p>
                <p className="text-2xl font-bold text-stone-800">2</p>
              </div>
            </div>
          </Card.Content>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1">
          <Card.Header>
            <Card.Title>待包装批次</Card.Title>
            <Card.Description>选择批次进行包装</Card.Description>
          </Card.Header>
          <Card.Content className="p-0">
            <div className="divide-y divide-stone-100 max-h-[500px] overflow-y-auto">
              {packagingBatches.map((batch) => (
                <button
                  key={batch.batchNo}
                  onClick={() => handleSelectBatch(batch.batchNo)}
                  className={`w-full p-4 text-left transition-colors ${
                    selectedBatch === batch.batchNo
                      ? 'bg-purple-50 border-l-4 border-purple-500'
                      : 'hover:bg-stone-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-stone-800">{batch.batchNo}</p>
                      <p className="text-sm text-stone-500">{batch.recipeName}</p>
                    </div>
                    <StatusBadge status={batch.status} />
                  </div>
                  <div className="mt-2 grid grid-cols-2 gap-2 text-xs text-stone-500">
                    <span className="flex items-center gap-1">
                      <Hash className="w-3 h-3" />
                      {batch.totalPieces}根
                    </span>
                    <span className="flex items-center gap-1">
                      <Scale className="w-3 h-3" />
                      {batch.lengthCm}cm
                    </span>
                  </div>
                </button>
              ))}
              {packagingBatches.length === 0 && (
                <div className="py-12 text-center text-stone-400">
                  <Package className="w-10 h-10 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">暂无待包装批次</p>
                </div>
              )}
            </div>
          </Card.Content>
        </Card>

        <Card className="lg:col-span-2">
          <Card.Header>
            <Card.Title>
              <span className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-purple-600" />
                包装计量台
              </span>
            </Card.Title>
            <Card.Description>
              {selected ? `${selected.batchNo} - ${selected.recipeName}` : '请选择批次进行包装'}
            </Card.Description>
          </Card.Header>
          <Card.Content>
            {selected ? (
              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-medium text-stone-700 mb-3">选择包装规格</h4>
                  <div className="grid grid-cols-4 gap-3">
                    {packageSizes.map((size) => (
                      <button
                        key={size.weight}
                        onClick={() => setPackageWeight(size.weight)}
                        className={`p-4 rounded-xl border-2 transition-all ${
                          packageWeight === size.weight
                            ? 'border-purple-500 bg-purple-50'
                            : 'border-stone-200 hover:border-stone-300'
                        }`}
                      >
                        <p className="text-xl font-bold text-stone-800">{size.weight}g</p>
                        <p className="text-xs text-stone-500 mt-1">{size.label}</p>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-gradient-to-br from-blue-50 to-sky-50 rounded-xl p-5 border border-blue-100">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-medium text-stone-600 flex items-center gap-2">
                        <Droplets className="w-4 h-4" />
                        含水率检测
                      </span>
                      {isMoistureNormal ? (
                        <span className="text-xs text-emerald-600 bg-emerald-100 px-2 py-1 rounded-full">
                          合格
                        </span>
                      ) : (
                        <span className="text-xs text-red-600 bg-red-100 px-2 py-1 rounded-full flex items-center gap-1">
                          <AlertTriangle className="w-3 h-3" /> 超标
                        </span>
                      )}
                    </div>
                    <div className="text-center">
                      <span className="text-5xl font-bold text-stone-800">{moistureRate}</span>
                      <span className="text-xl text-stone-500 ml-1">%</span>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="18"
                      step="0.1"
                      value={moistureRate}
                      onChange={(e) => setMoistureRate(parseFloat(e.target.value))}
                      className="w-full mt-4 accent-blue-500"
                    />
                    <div className="flex justify-between text-xs text-stone-400 mt-1">
                      <span>10%</span>
                      <span className={isMoistureNormal ? 'text-emerald-500' : ''}>
                        标准: 12-14.5%
                      </span>
                      <span>18%</span>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-purple-50 to-violet-50 rounded-xl p-5 border border-purple-100">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-medium text-stone-600 flex items-center gap-2">
                        <Scale className="w-4 h-4" />
                        包装计数
                      </span>
                      <span className="text-xs text-purple-600 bg-purple-100 px-2 py-1 rounded-full">
                        进行中
                      </span>
                    </div>
                    <div className="text-center">
                      <span className="text-5xl font-bold text-stone-800">{packageCount}</span>
                      <span className="text-xl text-stone-500 ml-1">包</span>
                    </div>
                    <p className="text-center text-sm text-stone-400 mt-2">
                      总重量: {totalWeight().toFixed(1)} 公斤
                    </p>
                    <div className="mt-4 flex justify-center gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setPackageCount(Math.max(0, packageCount - 10))}
                      >
                        -10
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setPackageCount(Math.max(0, packageCount - 1))}
                      >
                        -1
                      </Button>
                      <Button size="sm" onClick={() => setPackageCount(packageCount + 1)}>
                        +1
                      </Button>
                      <Button size="sm" onClick={() => setPackageCount(packageCount + 10)}>
                        +10
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="bg-stone-50 rounded-xl p-5">
                  <h4 className="font-medium text-stone-800 mb-4 flex items-center gap-2">
                    <QrCode className="w-5 h-5 text-stone-600" />
                    批次信息
                  </h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center justify-between p-3 bg-white rounded-lg">
                      <span className="text-sm text-stone-500">批次号</span>
                      <span className="font-mono font-medium text-stone-800">{generateBatchNo()}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-white rounded-lg">
                      <span className="text-sm text-stone-500">生产日期</span>
                      <span className="font-medium text-stone-800">
                        {new Date().toLocaleDateString('zh-CN')}
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-white rounded-lg">
                      <span className="text-sm text-stone-500">保质期至</span>
                      <span className="font-medium text-amber-600">{calculateExpireDate()}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-white rounded-lg">
                      <span className="text-sm text-stone-500">包装规格</span>
                      <span className="font-medium text-stone-800">{packageWeight}g/包</span>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-stone-100">
                  <Button variant="outline">打印标签</Button>
                  <Button
                    onClick={handleComplete}
                    disabled={packageCount === 0 || !isMoistureNormal}
                  >
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    完成包装，入库
                  </Button>
                </div>
              </div>
            ) : (
              <div className="py-20 text-center text-stone-400">
                <Package className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg">请从左侧选择一个批次</p>
                <p className="text-sm mt-1">进行计量包装</p>
              </div>
            )}
          </Card.Content>
        </Card>
      </div>
    </div>
  );
}
