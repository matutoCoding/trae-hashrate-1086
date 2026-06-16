import { useState, useEffect } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { ProgressBar } from '@/components/ui/ProgressBar';
import {
  HandCoins,
  Clock,
  Thermometer,
  Play,
  Pause,
  RotateCcw,
  CheckCircle,
  Timer,
} from 'lucide-react';

export default function Kneading() {
  const { batches, updateBatchStatus } = useAppStore();
  const [selectedBatch, setSelectedBatch] = useState<string | null>(null);
  const [kneadingTime, setKneadingTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [restingTime, setRestingTime] = useState(0);
  const [isResting, setIsResting] = useState(false);
  const [temperature, setTemperature] = useState(25);

  const kneadingBatches = batches.filter((b) => b.status === 'kneading');
  const selected = batches.find((b) => b.batchNo === selectedBatch);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isRunning && kneadingTime < (selected?.kneadingMinutes || 20) * 60) {
      interval = setInterval(() => {
        setKneadingTime((t) => t + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning, kneadingTime, selected]);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isResting && restingTime < (selected?.restingMinutes || 120) * 60) {
      interval = setInterval(() => {
        setRestingTime((t) => t + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isResting, restingTime, selected]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const handleSelectBatch = (batchNo: string) => {
    setSelectedBatch(batchNo);
    setKneadingTime(0);
    setRestingTime(0);
    setIsRunning(false);
    setIsResting(false);
  };

  const handleComplete = () => {
    if (selectedBatch) {
      updateBatchStatus(selectedBatch, 'racking');
      setSelectedBatch(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center">
          <HandCoins className="w-6 h-6 text-orange-600" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-stone-800">和面醒面</h2>
          <p className="text-sm text-stone-500">面粉加盐和面，醒面饧面工艺管理</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1">
          <Card.Header>
            <Card.Title>待和面批次</Card.Title>
            <Card.Description>选择批次开始和面</Card.Description>
          </Card.Header>
          <Card.Content className="p-0">
            <div className="divide-y divide-stone-100 max-h-96 overflow-y-auto">
              {kneadingBatches.map((batch) => (
                <button
                  key={batch.batchNo}
                  onClick={() => handleSelectBatch(batch.batchNo)}
                  className={`w-full p-4 text-left transition-colors ${
                    selectedBatch === batch.batchNo
                      ? 'bg-orange-50 border-l-4 border-orange-500'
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
                  <div className="mt-2 text-sm text-stone-500">
                    面粉: {batch.flourAmount}kg · {batch.operator}
                  </div>
                </button>
              ))}
            </div>
          </Card.Content>
        </Card>

        <Card className="lg:col-span-2">
          <Card.Header>
            <Card.Title>
              <span className="flex items-center gap-2">
                <Timer className="w-5 h-5 text-orange-600" />
                和面控制台
              </span>
            </Card.Title>
            <Card.Description>
              {selected ? `${selected.batchNo} - ${selected.recipeName}` : '请选择一个批次开始和面'}
            </Card.Description>
          </Card.Header>
          <Card.Content>
            {selected ? (
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl p-6 text-center border border-orange-100">
                    <p className="text-sm text-stone-500 mb-2">和面计时</p>
                    <div className="text-5xl font-bold text-stone-800 font-mono">
                      {formatTime(kneadingTime)}
                    </div>
                    <p className="text-sm text-stone-400 mt-2">
                      目标: {selected.kneadingMinutes || 20}:00
                    </p>
                    <ProgressBar
                      value={kneadingTime}
                      max={(selected.kneadingMinutes || 20) * 60}
                      color="amber"
                      className="mt-4"
                    />
                    <div className="mt-4 flex justify-center gap-2">
                      <Button
                        size="sm"
                        onClick={() => setIsRunning(!isRunning)}
                        disabled={isResting}
                      >
                        {isRunning ? (
                          <><Pause className="w-4 h-4 mr-1" /> 暂停</>
                        ) : (
                          <><Play className="w-4 h-4 mr-1" /> 开始</>
                        )}
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => { setKneadingTime(0); setIsRunning(false); }}
                      >
                        <RotateCcw className="w-4 h-4 mr-1" /> 重置
                      </Button>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-blue-50 to-sky-50 rounded-2xl p-6 text-center border border-blue-100">
                    <p className="text-sm text-stone-500 mb-2">醒面计时</p>
                    <div className="text-5xl font-bold text-stone-800 font-mono">
                      {formatTime(restingTime)}
                    </div>
                    <p className="text-sm text-stone-400 mt-2">
                      目标: {selected.restingMinutes || 120}:00
                    </p>
                    <ProgressBar
                      value={restingTime}
                      max={(selected.restingMinutes || 120) * 60}
                      color="blue"
                      className="mt-4"
                    />
                    <div className="mt-4 flex justify-center gap-2">
                      <Button
                        size="sm"
                        onClick={() => setIsResting(!isResting)}
                        disabled={kneadingTime < (selected.kneadingMinutes || 20) * 60}
                      >
                        {isResting ? (
                          <><Pause className="w-4 h-4 mr-1" /> 暂停</>
                        ) : (
                          <><Play className="w-4 h-4 mr-1" /> 开始醒面</>
                        )}
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => { setRestingTime(0); setIsResting(false); }}
                      >
                        <RotateCcw className="w-4 h-4 mr-1" /> 重置
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-stone-50 rounded-xl p-4">
                    <div className="flex items-center gap-2 text-stone-500 mb-2">
                      <Thermometer className="w-5 h-5" />
                      <span className="text-sm">面团温度</span>
                    </div>
                    <div className="flex items-end gap-2">
                      <span className="text-3xl font-bold text-stone-800">{temperature}</span>
                      <span className="text-lg text-stone-500 mb-1">°C</span>
                    </div>
                    <input
                      type="range"
                      min="15"
                      max="35"
                      value={temperature}
                      onChange={(e) => setTemperature(parseFloat(e.target.value))}
                      className="w-full mt-2 accent-orange-500"
                    />
                  </div>

                  <div className="bg-stone-50 rounded-xl p-4">
                    <div className="flex items-center gap-2 text-stone-500 mb-2">
                      <Clock className="w-5 h-5" />
                      <span className="text-sm">总和面时长</span>
                    </div>
                    <p className="text-2xl font-bold text-stone-800">
                      {Math.floor(((kneadingTime + restingTime) / 60))} 分钟
                    </p>
                    <p className="text-xs text-stone-400 mt-1">含醒面时间</p>
                  </div>

                  <div className="bg-stone-50 rounded-xl p-4">
                    <div className="flex items-center gap-2 text-stone-500 mb-2">
                      <HandCoins className="w-5 h-5" />
                      <span className="text-sm">面筋状态</span>
                    </div>
                    <p className="text-2xl font-bold text-emerald-600">良好</p>
                    <p className="text-xs text-stone-400 mt-1">弹性适中</p>
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-stone-100">
                  <Button variant="outline">记录温度</Button>
                  <Button
                    onClick={handleComplete}
                    disabled={restingTime < (selected.restingMinutes || 120) * 60}
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    完成和面，进入上架
                  </Button>
                </div>
              </div>
            ) : (
              <div className="py-20 text-center text-stone-400">
                <HandCoins className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg">请从左侧选择一个批次</p>
                <p className="text-sm mt-1">开始和面醒面操作</p>
              </div>
            )}
          </Card.Content>
        </Card>
      </div>
    </div>
  );
}
