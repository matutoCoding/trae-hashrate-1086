import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '@/store/useAppStore';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { StatusBadge } from '@/components/ui/StatusBadge';
import {
  Layers,
  CheckCircle2,
  Clock,
  User,
  Plus,
  Minus,
  Scroll,
  ArrowRight,
} from 'lucide-react';

const rackPositions = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  position: `A${String(i + 1).padStart(2, '0')}`,
}));

export default function Racking() {
  const navigate = useNavigate();
  const { batches, updateBatch, updateBatchStatus } = useAppStore();
  const [selectedBatch, setSelectedBatch] = useState<string | null>(null);
  const [rackCount, setRackCount] = useState(6);
  const [sticksPerRack, setSticksPerRack] = useState(12);
  const [assignedRacks, setAssignedRacks] = useState<number[]>([]);

  const rackingBatches = batches.filter((b) => b.status === 'racking');
  const selected = batches.find((b) => b.batchNo === selectedBatch);

  useEffect(() => {
    if (selected) {
      setRackCount(selected.rackCount || 6);
      setSticksPerRack(selected.sticksPerRack || 12);
      setAssignedRacks(selected.assignedRacks || []);
    }
  }, [selectedBatch, selected]);

  const handleSelectBatch = (batchNo: string) => {
    setSelectedBatch(batchNo);
  };

  const handleSaveRackData = () => {
    if (selectedBatch) {
      updateBatch(selectedBatch, {
        rackCount,
        sticksPerRack,
        assignedRacks,
      });
    }
  };

  const toggleRack = (rackId: number) => {
    let newAssigned: number[];
    if (assignedRacks.includes(rackId)) {
      newAssigned = assignedRacks.filter((r) => r !== rackId);
    } else if (assignedRacks.length < rackCount) {
      newAssigned = [...assignedRacks, rackId];
    } else {
      return;
    }
    setAssignedRacks(newAssigned);
  };

  const handleRackCountChange = (count: number) => {
    setRackCount(count);
    if (assignedRacks.length > count) {
      setAssignedRacks(assignedRacks.slice(0, count));
    }
  };

  const handleComplete = () => {
    if (selectedBatch) {
      updateBatch(selectedBatch, {
        rackCount,
        sticksPerRack,
        assignedRacks,
      });
      updateBatchStatus(selectedBatch, 'drying');
      navigate('/drying');
    }
  };

  const estimatedPieces = rackCount * sticksPerRack * 2;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
          <Layers className="w-6 h-6 text-blue-600" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-stone-800">上架盘条</h2>
          <p className="text-sm text-stone-500">搓条盘条上竹，面架状态管理</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1">
          <Card.Header>
            <Card.Title>待上架批次</Card.Title>
            <Card.Description>选择批次开始上架盘条</Card.Description>
          </Card.Header>
          <Card.Content className="p-0">
            <div className="divide-y divide-stone-100 max-h-[500px] overflow-y-auto">
              {rackingBatches.map((batch) => (
                <button
                  key={batch.batchNo}
                  onClick={() => handleSelectBatch(batch.batchNo)}
                  className={`w-full p-4 text-left transition-colors ${
                    selectedBatch === batch.batchNo
                      ? 'bg-blue-50 border-l-4 border-blue-500'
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
                  <div className="mt-2 flex flex-wrap gap-3 text-sm text-stone-500">
                    <span className="flex items-center gap-1">
                      <User className="w-3.5 h-3.5" />
                      {batch.operator}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {batch.kneadingMinutes}分钟和面
                    </span>
                    {batch.rackCount && (
                      <span className="text-blue-600 font-medium">
                        已设置 {batch.rackCount} 架
                      </span>
                    )}
                  </div>
                </button>
              ))}
              {rackingBatches.length === 0 && (
                <div className="py-12 text-center text-stone-400">
                  <Layers className="w-10 h-10 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">暂无待上架批次</p>
                  <p className="text-xs mt-1">请先完成和面醒面</p>
                  <Button
                    size="sm"
                    variant="outline"
                    className="mt-3"
                    onClick={() => navigate('/kneading')}
                  >
                    去和面
                    <ArrowRight className="w-3.5 h-3.5 ml-1" />
                  </Button>
                </div>
              )}
            </div>
          </Card.Content>
        </Card>

        <Card className="lg:col-span-2">
          <Card.Header>
            <div className="flex items-center justify-between">
              <div>
                <Card.Title>
                  <span className="flex items-center gap-2">
                    <Scroll className="w-5 h-5 text-blue-600" />
                    盘条上架操作台
                  </span>
                </Card.Title>
                <Card.Description>
                  {selected ? (
                    <span>
                      {selected.batchNo} - {selected.recipeName}
                      {selected.assignedRacks && selected.assignedRacks.length > 0 && (
                        <span className="ml-2 text-blue-600">
                          (已保存上架数据)
                        </span>
                      )}
                    </span>
                  ) : (
                    '请选择批次进行上架操作'
                  )}
                </Card.Description>
              </div>
              {selected && (
                <div className="text-right">
                  <p className="text-sm text-stone-500">已分配面架</p>
                  <p className="text-lg font-bold text-blue-600">
                    {assignedRacks.length} / {rackCount} 架
                  </p>
                </div>
              )}
            </div>
          </Card.Header>
          <Card.Content>
            {selected ? (
              <div className="space-y-6">
                <div className="flex flex-wrap gap-4 items-end">
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">
                      面架数量
                    </label>
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleRackCountChange(Math.max(1, rackCount - 1))}
                      >
                        <Minus className="w-4 h-4" />
                      </Button>
                      <span className="w-16 text-center text-xl font-bold text-stone-800">
                        {rackCount}
                      </span>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleRackCountChange(rackCount + 1)}
                      >
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">
                      每架竹筷数
                    </label>
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setSticksPerRack(Math.max(1, sticksPerRack - 1))}
                      >
                        <Minus className="w-4 h-4" />
                      </Button>
                      <span className="w-16 text-center text-xl font-bold text-stone-800">
                        {sticksPerRack}
                      </span>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setSticksPerRack(sticksPerRack + 1)}
                      >
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="bg-blue-50 rounded-lg px-4 py-3">
                    <p className="text-xs text-blue-600 mb-1">预计总面条数</p>
                    <p className="text-2xl font-bold text-blue-700">
                      {estimatedPieces}
                      <span className="text-sm font-normal ml-1">根</span>
                    </p>
                  </div>

                  <Button size="sm" variant="outline" onClick={handleSaveRackData}>
                    保存设置
                  </Button>
                </div>

                <div>
                  <h4 className="text-sm font-medium text-stone-700 mb-3 flex items-center gap-2">
                    <Layers className="w-4 h-4" />
                    面架位置分配
                    <span className="text-xs text-stone-400 font-normal">
                      (点击选择面架位置，共需选 {rackCount} 个)
                    </span>
                  </h4>
                  <div className="grid grid-cols-5 gap-3">
                    {rackPositions.map((rack) => {
                      const isAssigned = assignedRacks.includes(rack.id);
                      const isDisabled = !isAssigned && assignedRacks.length >= rackCount;
                      return (
                        <button
                          key={rack.id}
                          onClick={() => toggleRack(rack.id)}
                          disabled={isDisabled}
                          className={`relative p-4 rounded-xl border-2 transition-all ${
                            isAssigned
                              ? 'border-blue-500 bg-blue-50'
                              : isDisabled
                              ? 'border-stone-100 bg-stone-50 opacity-50 cursor-not-allowed'
                              : 'border-stone-200 hover:border-stone-300 hover:bg-stone-50'
                          }`}
                        >
                          {isAssigned && (
                            <CheckCircle2 className="absolute top-2 right-2 w-5 h-5 text-blue-500" />
                          )}
                          <div className="text-center">
                            <div className="text-2xl font-bold text-stone-800">
                              {rack.position}
                            </div>
                            <div className="text-xs text-stone-500 mt-1">
                              {sticksPerRack} 竹筷
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="bg-gradient-to-r from-stone-50 to-stone-100 rounded-xl p-5">
                  <h4 className="font-medium text-stone-800 mb-3">盘条操作要点</h4>
                  <ul className="space-y-2 text-sm text-stone-600">
                    <li className="flex items-start gap-2">
                      <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs flex-shrink-0 mt-0.5">1</span>
                      将醒好的面团揉搓成长条，直径约2-3厘米
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs flex-shrink-0 mt-0.5">2</span>
                      面条缠绕在两根竹筷之间，保持均匀张力
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs flex-shrink-0 mt-0.5">3</span>
                      每架均匀分布{sticksPerRack}对竹筷，间距适中
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs flex-shrink-0 mt-0.5">4</span>
                      上架后需静置醒发30分钟再进行开面拉伸
                    </li>
                  </ul>
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-stone-100">
                  <Button variant="outline" onClick={handleSaveRackData}>
                    保存草稿
                  </Button>
                  <Button
                    onClick={handleComplete}
                    disabled={assignedRacks.length < rackCount}
                  >
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    完成上架，进入晾晒
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              </div>
            ) : (
              <div className="py-20 text-center text-stone-400">
                <Layers className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg">请从左侧选择一个批次</p>
                <p className="text-sm mt-1">进行上架盘条操作</p>
              </div>
            )}
          </Card.Content>
        </Card>
      </div>
    </div>
  );
}
