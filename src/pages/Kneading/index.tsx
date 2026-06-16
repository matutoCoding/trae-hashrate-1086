import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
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
  ArrowRight,
  User,
} from 'lucide-react';

export default function Kneading() {
  const navigate = useNavigate();
  const { batches, updateBatch, updateBatchStatus } = useAppStore();
  const [selectedBatch, setSelectedBatch] = useState<string | null>(null);
  const [kneadingTime, setKneadingTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [restingTime, setRestingTime] = useState(0);
  const [isResting, setIsResting] = useState(false);
  const [temperature, setTemperature] = useState(25);

  const kneadingBatches = batches.filter((b) => b.status === 'kneading');
  const selected = batches.find((b) => b.batchNo === selectedBatch);

  const targetKneadingMinutes = selected?.kneadingMinutes || 20;
  const targetRestingMinutes = selected?.restingMinutes || 120;

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isRunning && kneadingTime < targetKneadingMinutes * 60) {
      interval = setInterval(() => {
        setKneadingTime((t) => t + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning, kneadingTime, targetKneadingMinutes]);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isResting && restingTime < targetRestingMinutes * 60) {
      interval = setInterval(() => {
        setRestingTime((t) => t + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isResting, restingTime, targetRestingMinutes]);

  useEffect(() => {
    if (selected) {
      setKneadingTime(0);
      setRestingTime(0);
      setIsRunning(false);
      setIsResting(false);
      setTemperature(selected.temperature || 25);
    }
  }, [selectedBatch, selected]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const handleSelectBatch = (batchNo: string) => {
    setSelectedBatch(batchNo);
  };

  const handleComplete = () => {
    if (selectedBatch) {
      updateBatch(selectedBatch, {
        temperature,
      });
      updateBatchStatus(selectedBatch, 'racking');
      navigate('/racking');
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
            <div className="divide-y divide-stone-100 max-h-[500px] overflow-y-auto">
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
                  <div className="mt-2 grid grid-cols-2 gap-2 text-xs text-stone-500">
                    <span className="flex items-center gap-1">
                      <User className="w-3.5 h-3.5" />
                      {batch.operator}
                    </span>
                    <span className="flex items-center gap-1">
                      <Timer className="w-3.5 h-3.5" />
                      和面{batch.kneadingMinutes}min
                    </span>
                  </div>
                </button>
              ))}
              {kneadingBatches.length === 0 && (
                <div className="py-12 text-center text-stone-400">
                  <HandCoins className="w-10 h-10 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">暂无待和面批次</p>
                  <p className="text-xs mt-1">请先在原料配粉中创建批次</p>
                </div>
              )}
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
              {selected ? (
                <span>
                  {selected.batchNo} - {selected.recipeName}
                  <span className="ml-2 text-orange-600">
                    (配方: 和面{targetKneadingMinutes}分钟 / 醒面{targetRestingMinutes}分钟)
                  </span>
                </span>
              ) : (
                '请选择一个批次开始和面'
              )}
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
                      目标: {String(targetKneadingMinutes).padStart(2, '0')}:00
                    </p>
                    <ProgressBar
                      value={kneadingTime}
                      max={targetKneadingMinutes * 60}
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
                      目标: {String(targetRestingMinutes).padStart(2, '0')}:00
                    </p>
                    <ProgressBar
                      value={restingTime}
                      max={targetRestingMinutes * 60}
                      color="blue"
                      className="mt-4"
                    />
                    <div className="mt-4 flex justify-center gap-2">
                      <Button
                        size="sm"
                        onClick={() => setIsResting(!isResting)}
                        disabled={kneadingTime < targetKneadingMinutes * 60}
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
                    {kneadingTime < targetKneadingMinutes * 60 && (
                      <p className="text-xs text-stone-400 mt-2">请先完成和面再开始醒面</p>
                    )}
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
                      <span className="text-sm">总时长</span>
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
                    <p className="text-2xl font-bold text-emerald-600">
                      {kneadingTime >= targetKneadingMinutes * 60 ? '良好' : '形成中'}
                    </p>
                    <p className="text-xs text-stone-400 mt-1">
                      {kneadingTime >= targetKneadingMinutes * 60 ? '弹性适中' : '继续揉面'}
                    </p>
                  </div>
                </div>

                <div className="bg-stone-50 rounded-xl p-5">
                  <h4 className="font-medium text-stone-800 mb-3">操作要点</h4>
                  <ul className="space-y-2 text-sm text-stone-600">
                    <li className="flex items-start gap-2">
                      <span className="w-5 h-5 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center text-xs flex-shrink-0 mt-0.5">1</span>
                      将配好的面粉、盐和水倒入和面机，低速搅拌{targetKneadingMinutes}分钟
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-5 h-5 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center text-xs flex-shrink-0 mt-0.5">2</span>
                      和面完成后，将面团取出揉至光滑，放入盆中
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-5 h-5 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center text-xs flex-shrink-0 mt-0.5">3</span>
                      盖上湿布，在{temperature}°C环境下醒面{targetRestingMinutes}分钟
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-5 h-5 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center text-xs flex-shrink-0 mt-0.5">4</span>
                      醒面期间可进行1-2次揉面，增强面筋韧性
                    </li>
                  </ul>
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-stone-100">
                  <Button variant="outline">记录温度</Button>
                  <Button
                    onClick={handleComplete}
                    disabled={restingTime < targetRestingMinutes * 60}
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    完成和面，进入上架
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              </div>
            ) : (
              <div className="py-20 text-center text-stone-400">
                <HandCoins className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg">请从左侧选择一个批次</p>
                <p className="text-sm mt-1">开始和面醒面操作</p>
                {kneadingBatches.length === 0 && (
                  <Button
                    className="mt-4"
                    onClick={() => navigate('/mixing')}
                  >
                    去创建批次
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                )}
              </div>
            )}
          </Card.Content>
        </Card>
      </div>
    </div>
  );
}
