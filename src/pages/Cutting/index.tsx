import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '@/store/useAppStore';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { StatusBadge } from '@/components/ui/StatusBadge';
import {
  Scissors,
  Ruler,
  PackageOpen,
  CheckCircle2,
  Clock,
  Layers,
  Hash,
  ArrowRight,
} from 'lucide-react';

const lengthPresets = [
  { label: '短款(18cm)', value: 18 },
  { label: '标准(20cm)', value: 20 },
  { label: '长款(22cm)', value: 22 },
  { label: '特长(25cm)', value: 25 },
];

export default function Cutting() {
  const navigate = useNavigate();
  const { batches, updateBatch, updateBatchStatus } = useAppStore();
  const [selectedBatch, setSelectedBatch] = useState<string | null>(null);
  const [lengthCm, setLengthCm] = useState(20);
  const [totalPieces, setTotalPieces] = useState(0);

  const cuttingBatches = batches.filter((b) => b.status === 'cutting');
  const selected = batches.find((b) => b.batchNo === selectedBatch);

  useEffect(() => {
    if (selected) {
      setLengthCm(selected.lengthCm || 20);
      setTotalPieces(selected.totalPieces || 0);
    }
  }, [selectedBatch, selected]);

  const handleSelectBatch = (batchNo: string) => {
    setSelectedBatch(batchNo);
  };

  const handleSave = () => {
    if (selectedBatch) {
      updateBatch(selectedBatch, {
        lengthCm,
        totalPieces,
      });
    }
  };

  const handleComplete = () => {
    if (selectedBatch) {
      updateBatch(selectedBatch, {
        lengthCm,
        totalPieces,
      });
      updateBatchStatus(selectedBatch, 'packaging');
      navigate('/packaging');
    }
  };

  const estimatePieces = () => {
    if (!selected) return 0;
    const rackCount = selected.rackCount || 6;
    const sticksPerRack = selected.sticksPerRack || 12;
    return rackCount * sticksPerRack * 2;
  };

  const estimated = estimatePieces();
  const progressPercent = estimated > 0 ? (totalPieces / estimated) * 100 : 0;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center">
          <Scissors className="w-6 h-6 text-emerald-600" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-stone-800">下架切面</h2>
          <p className="text-sm text-stone-500">下架收面、定尺切段</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <Card.Content className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center">
                <Layers className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <p className="text-sm text-stone-500">待切批次</p>
                <p className="text-2xl font-bold text-stone-800">{cuttingBatches.length}</p>
              </div>
            </div>
          </Card.Content>
        </Card>
        <Card>
          <Card.Content className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                <Scissors className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-stone-500">今日已切</p>
                <p className="text-2xl font-bold text-stone-800">3 批</p>
              </div>
            </div>
          </Card.Content>
        </Card>
        <Card>
          <Card.Content className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
                <Hash className="w-5 h-5 text-amber-600" />
              </div>
              <div>
                <p className="text-sm text-stone-500">今日产量</p>
                <p className="text-2xl font-bold text-stone-800">2,400</p>
              </div>
            </div>
          </Card.Content>
        </Card>
        <Card>
          <Card.Content className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                <Ruler className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-stone-500">当前规格</p>
                <p className="text-2xl font-bold text-stone-800">{lengthCm}cm</p>
              </div>
            </div>
          </Card.Content>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1">
          <Card.Header>
            <Card.Title>待切批次</Card.Title>
            <Card.Description>选择批次进行切面</Card.Description>
          </Card.Header>
          <Card.Content className="p-0">
            <div className="divide-y divide-stone-100 max-h-[500px] overflow-y-auto">
              {cuttingBatches.map((batch) => (
                <button
                  key={batch.batchNo}
                  onClick={() => handleSelectBatch(batch.batchNo)}
                  className={`w-full p-4 text-left transition-colors ${
                    selectedBatch === batch.batchNo
                      ? 'bg-emerald-50 border-l-4 border-emerald-500'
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
                  <div className="mt-2 flex flex-wrap gap-2 text-xs text-stone-500">
                    <span className="flex items-center gap-1">
                      <Layers className="w-3 h-3" />
                      {batch.rackCount || 6}架
                    </span>
                    <span className="flex items-center gap-1">
                      {batch.isHollow ? '🍜 空心面' : '🥢 实心面'}
                    </span>
                    {batch.totalPieces && batch.totalPieces > 0 && (
                      <span className="text-emerald-600 font-medium">
                        已切 {batch.totalPieces} 根
                      </span>
                    )}
                  </div>
                </button>
              ))}
              {cuttingBatches.length === 0 && (
                <div className="py-12 text-center text-stone-400">
                  <Scissors className="w-10 h-10 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">暂无待切批次</p>
                  <p className="text-xs mt-1">请先完成晾晒</p>
                  <Button
                    size="sm"
                    variant="outline"
                    className="mt-3"
                    onClick={() => navigate('/drying')}
                  >
                    去晾晒
                    <ArrowRight className="w-3.5 h-3.5 ml-1" />
                  </Button>
                </div>
              )}
            </div>
          </Card.Content>
        </Card>

        <Card className="lg:col-span-2">
          <Card.Header>
            <Card.Title>
              <span className="flex items-center gap-2">
                <PackageOpen className="w-5 h-5 text-emerald-600" />
                切面操作台
              </span>
            </Card.Title>
            <Card.Description>
              {selected ? `${selected.batchNo} - ${selected.recipeName}` : '请选择批次进行切面操作'}
            </Card.Description>
          </Card.Header>
          <Card.Content>
            {selected ? (
              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-medium text-stone-700 mb-3">
                    选择切段长度
                  </h4>
                  <div className="grid grid-cols-4 gap-3">
                    {lengthPresets.map((preset) => (
                      <button
                        key={preset.value}
                        onClick={() => setLengthCm(preset.value)}
                        className={`p-3 rounded-xl border-2 transition-all ${
                          lengthCm === preset.value
                            ? 'border-emerald-500 bg-emerald-50'
                            : 'border-stone-200 hover:border-stone-300'
                        }`}
                      >
                        <p className="text-lg font-bold text-stone-800">{preset.value}cm</p>
                        <p className="text-xs text-stone-500 mt-1">{preset.label}</p>
                      </button>
                    ))}
                  </div>
                  <div className="mt-4">
                    <label className="block text-sm text-stone-500 mb-2">
                      自定义长度: {lengthCm} cm
                    </label>
                    <input
                      type="range"
                      min="10"
                      max="30"
                      value={lengthCm}
                      onChange={(e) => setLengthCm(parseInt(e.target.value))}
                      className="w-full accent-emerald-500"
                    />
                  </div>
                </div>

                <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-5 border border-emerald-100">
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <p className="text-sm text-stone-500 mb-1">预计面条数</p>
                      <p className="text-3xl font-bold text-stone-800">{estimated}</p>
                      <p className="text-xs text-stone-400 mt-1">根 (上架数据)</p>
                    </div>
                    <div>
                      <p className="text-sm text-stone-500 mb-1">切段长度</p>
                      <p className="text-3xl font-bold text-emerald-600">{lengthCm}</p>
                      <p className="text-xs text-stone-400 mt-1">厘米</p>
                    </div>
                    <div>
                      <p className="text-sm text-stone-500 mb-1">已完成</p>
                      <p className="text-3xl font-bold text-stone-800">{totalPieces}</p>
                      <p className="text-xs text-stone-400 mt-1">根</p>
                    </div>
                  </div>

                  <div className="mt-5">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-stone-500">切面进度</span>
                      <span className="font-medium text-emerald-600">
                        {progressPercent.toFixed(0)}%
                      </span>
                    </div>
                    <div className="h-3 bg-white/60 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full transition-all duration-500"
                        style={{ width: `${Math.min(progressPercent, 100)}%` }}
                      />
                    </div>
                  </div>

                  <div className="mt-4 flex justify-center gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setTotalPieces(Math.max(0, totalPieces - 50))}
                    >
                      -50
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setTotalPieces(Math.max(0, totalPieces - 10))}
                    >
                      -10
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setTotalPieces(Math.max(0, totalPieces - 1))}
                    >
                      -1
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => setTotalPieces(totalPieces + 1)}
                    >
                      +1
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => setTotalPieces(totalPieces + 10)}
                    >
                      +10
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => setTotalPieces(totalPieces + 50)}
                    >
                      +50
                    </Button>
                  </div>
                </div>

                <div className="bg-stone-50 rounded-xl p-5">
                  <h4 className="font-medium text-stone-800 mb-3">切面操作要点</h4>
                  <ul className="space-y-2 text-sm text-stone-600">
                    <li className="flex items-start gap-2">
                      <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xs flex-shrink-0 mt-0.5">1</span>
                      将晾晒好的挂面从面架上取下，整理整齐
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xs flex-shrink-0 mt-0.5">2</span>
                      按{lengthCm}厘米的标准长度进行裁切
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xs flex-shrink-0 mt-0.5">3</span>
                      切除的头尾碎面可收集另行处理
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xs flex-shrink-0 mt-0.5">4</span>
                      切好的挂面整齐码放，准备进入计量包装
                    </li>
                  </ul>
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-stone-100">
                  <Button variant="outline" onClick={handleSave}>
                    保存进度
                  </Button>
                  <Button
                    onClick={handleComplete}
                    disabled={totalPieces === 0}
                  >
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    完成切面，进入包装
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              </div>
            ) : (
              <div className="py-20 text-center text-stone-400">
                <Scissors className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg">请从左侧选择一个批次</p>
                <p className="text-sm mt-1">进行下架切面操作</p>
              </div>
            )}
          </Card.Content>
        </Card>
      </div>
    </div>
  );
}
