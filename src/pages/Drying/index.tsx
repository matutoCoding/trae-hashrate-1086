import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '@/store/useAppStore';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { ProgressBar } from '@/components/ui/ProgressBar';
import {
  Sun,
  Thermometer,
  Droplets,
  Wind,
  CheckCircle2,
  Clock,
  Home,
  Trees,
  CircleDot,
  Layers,
  Gauge,
  ArrowRight,
} from 'lucide-react';

export default function Drying() {
  const navigate = useNavigate();
  const { batches, updateBatch, updateBatchStatus } = useAppStore();
  const [selectedBatch, setSelectedBatch] = useState<string | null>(null);
  const [environment, setEnvironment] = useState<'indoor' | 'outdoor'>('indoor');
  const [temperature, setTemperature] = useState(28);
  const [humidity, setHumidity] = useState(55);
  const [dryingProgress, setDryingProgress] = useState(60);

  const dryingBatches = batches.filter((b) => b.status === 'drying');
  const selected = batches.find((b) => b.batchNo === selectedBatch);

  useEffect(() => {
    if (selected) {
      setEnvironment(selected.environment || 'indoor');
      setTemperature(selected.dryingTemp || 28);
      setHumidity(selected.dryingHumidity || 55);
      setDryingProgress(selected.dryingProgress || 60);
    }
  }, [selectedBatch, selected]);

  const handleSelectBatch = (batchNo: string) => {
    setSelectedBatch(batchNo);
  };

  const estimatedPieces = selected
    ? (selected.rackCount || 6) * (selected.sticksPerRack || 12) * 2
    : 0;

  const handleCheckHollow = (isHollow: boolean) => {
    if (selectedBatch) {
      updateBatch(selectedBatch, { isHollow });
    }
  };

  const handleComplete = () => {
    if (selectedBatch) {
      updateBatch(selectedBatch, {
        environment,
        dryingTemp: temperature,
        dryingHumidity: humidity,
        dryingProgress: 100,
        isHollow: selected?.isHollow,
      });
      updateBatchStatus(selectedBatch, 'cutting');
      navigate('/cutting');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-sky-100 flex items-center justify-center">
          <Sun className="w-6 h-6 text-sky-600" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-stone-800">晾晒拉伸</h2>
          <p className="text-sm text-stone-500">面架开面拉长、室内外晾晒控湿</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <Card.Content className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
                <Thermometer className="w-5 h-5 text-amber-600" />
              </div>
              <div>
                <p className="text-sm text-stone-500">当前温度</p>
                <p className="text-2xl font-bold text-stone-800">28°C</p>
              </div>
            </div>
          </Card.Content>
        </Card>
        <Card>
          <Card.Content className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                <Droplets className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-stone-500">当前湿度</p>
                <p className="text-2xl font-bold text-stone-800">55%</p>
              </div>
            </div>
          </Card.Content>
        </Card>
        <Card>
          <Card.Content className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center">
                <Wind className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <p className="text-sm text-stone-500">风速</p>
                <p className="text-2xl font-bold text-stone-800">2.5m/s</p>
              </div>
            </div>
          </Card.Content>
        </Card>
        <Card>
          <Card.Content className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                <Clock className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-stone-500">晾晒中批次</p>
                <p className="text-2xl font-bold text-stone-800">{dryingBatches.length}</p>
              </div>
            </div>
          </Card.Content>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1">
          <Card.Header>
            <Card.Title>晾晒中批次</Card.Title>
            <Card.Description>选择批次查看详情</Card.Description>
          </Card.Header>
          <Card.Content className="p-0">
            <div className="divide-y divide-stone-100 max-h-[500px] overflow-y-auto">
              {dryingBatches.map((batch) => (
                <button
                  key={batch.batchNo}
                  onClick={() => handleSelectBatch(batch.batchNo)}
                  className={`w-full p-4 text-left transition-colors ${
                    selectedBatch === batch.batchNo
                      ? 'bg-sky-50 border-l-4 border-sky-500'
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
                  <div className="mt-2">
                    <ProgressBar value={batch.dryingProgress || 60} color="blue" height="sm" />
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2 text-xs text-stone-500">
                    <span className="flex items-center gap-1">
                      <Thermometer className="w-3 h-3" />
                      {batch.dryingTemp || 28}°C
                    </span>
                    <span className="flex items-center gap-1">
                      <Droplets className="w-3 h-3" />
                      {batch.dryingHumidity || 55}%
                    </span>
                    <span className="flex items-center gap-1">
                      <Layers className="w-3 h-3" />
                      {batch.rackCount || 6}架
                    </span>
                    {batch.environment === 'indoor' ? (
                      <span className="flex items-center gap-1">
                        <Home className="w-3 h-3" /> 室内
                      </span>
                    ) : (
                      <span className="flex items-center gap-1">
                        <Trees className="w-3 h-3" /> 室外
                      </span>
                    )}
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
                <Gauge className="w-5 h-5 text-sky-600" />
                晾晒控制中心
              </span>
            </Card.Title>
            <Card.Description>
              {selected ? `${selected.batchNo} - ${selected.recipeName}` : '请选择批次进行晾晒管理'}
            </Card.Description>
          </Card.Header>
          <Card.Content>
            {selected ? (
              <div className="space-y-6">
                <div className="bg-sky-50 rounded-xl p-4 border border-sky-100">
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <p className="text-xs text-stone-500 mb-1">面架数量</p>
                      <p className="text-2xl font-bold text-stone-800">
                        {selected.rackCount || 6}
                      </p>
                      <p className="text-xs text-stone-400">架</p>
                    </div>
                    <div>
                      <p className="text-xs text-stone-500 mb-1">每架竹筷</p>
                      <p className="text-2xl font-bold text-stone-800">
                        {selected.sticksPerRack || 12}
                      </p>
                      <p className="text-xs text-stone-400">对</p>
                    </div>
                    <div>
                      <p className="text-xs text-stone-500 mb-1">预计产量</p>
                      <p className="text-2xl font-bold text-sky-600">
                        {estimatedPieces}
                      </p>
                      <p className="text-xs text-stone-400">根</p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={() => setEnvironment('indoor')}
                    className={`flex-1 p-4 rounded-xl border-2 transition-all ${
                      environment === 'indoor'
                        ? 'border-sky-500 bg-sky-50'
                        : 'border-stone-200 hover:border-stone-300'
                    }`}
                  >
                    <Home className={`w-8 h-8 mx-auto mb-2 ${environment === 'indoor' ? 'text-sky-600' : 'text-stone-400'}`} />
                    <p className="text-center font-medium text-stone-800">室内晾晒</p>
                    <p className="text-xs text-center text-stone-500 mt-1">温湿度可控</p>
                  </button>
                  <button
                    onClick={() => setEnvironment('outdoor')}
                    className={`flex-1 p-4 rounded-xl border-2 transition-all ${
                      environment === 'outdoor'
                        ? 'border-amber-500 bg-amber-50'
                        : 'border-stone-200 hover:border-stone-300'
                    }`}
                  >
                    <Sun className={`w-8 h-8 mx-auto mb-2 ${environment === 'outdoor' ? 'text-amber-600' : 'text-stone-400'}`} />
                    <p className="text-center font-medium text-stone-800">室外晾晒</p>
                    <p className="text-xs text-center text-stone-500 mt-1">自然风干</p>
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-5 border border-amber-100">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-medium text-stone-600">温度控制</span>
                      <Thermometer className="w-5 h-5 text-amber-500" />
                    </div>
                    <div className="text-center">
                      <span className="text-4xl font-bold text-stone-800">{temperature}</span>
                      <span className="text-lg text-stone-500 ml-1">°C</span>
                    </div>
                    <input
                      type="range"
                      min="15"
                      max="40"
                      value={temperature}
                      onChange={(e) => setTemperature(parseFloat(e.target.value))}
                      className="w-full mt-4 accent-amber-500"
                    />
                    <div className="flex justify-between text-xs text-stone-400 mt-1">
                      <span>15°C</span>
                      <span>最佳: 25-30°C</span>
                      <span>40°C</span>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-blue-50 to-sky-50 rounded-xl p-5 border border-blue-100">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-medium text-stone-600">湿度控制</span>
                      <Droplets className="w-5 h-5 text-blue-500" />
                    </div>
                    <div className="text-center">
                      <span className="text-4xl font-bold text-stone-800">{humidity}</span>
                      <span className="text-lg text-stone-500 ml-1">%</span>
                    </div>
                    <input
                      type="range"
                      min="30"
                      max="80"
                      value={humidity}
                      onChange={(e) => setHumidity(parseFloat(e.target.value))}
                      className="w-full mt-4 accent-blue-500"
                    />
                    <div className="flex justify-between text-xs text-stone-400 mt-1">
                      <span>30%</span>
                      <span>最佳: 50-60%</span>
                      <span>80%</span>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-sm font-medium text-stone-700 flex items-center gap-2">
                      <Layers className="w-4 h-4" />
                      开面拉伸进度
                    </h4>
                    <span className="text-sm font-bold text-sky-600">{dryingProgress}%</span>
                  </div>
                  <ProgressBar value={dryingProgress} color="blue" showLabel height="lg" />
                  <div className="mt-3 flex justify-center gap-2">
                    <Button size="sm" variant="outline" onClick={() => setDryingProgress(Math.max(0, dryingProgress - 10))}>
                      -10%
                    </Button>
                    <Button size="sm" onClick={() => setDryingProgress(Math.min(100, dryingProgress + 10))}>
                      +10%
                    </Button>
                  </div>
                </div>

                <div className="bg-stone-50 rounded-xl p-5">
                  <h4 className="font-medium text-stone-800 mb-4 flex items-center gap-2">
                    <CircleDot className="w-5 h-5 text-purple-500" />
                    空心面成型判断
                  </h4>
                  <div className="flex gap-4">
                    <Button
                      variant={selected.isHollow === true ? 'primary' : 'outline'}
                      onClick={() => handleCheckHollow(true)}
                      className="flex-1"
                    >
                      <CheckCircle2 className="w-4 h-4 mr-2" />
                      空心成型
                    </Button>
                    <Button
                      variant={selected.isHollow === false ? 'primary' : 'outline'}
                      onClick={() => handleCheckHollow(false)}
                      className="flex-1"
                    >
                      实心面
                    </Button>
                  </div>
                  <p className="text-xs text-stone-500 mt-3 text-center">
                    {selected.isHollow
                      ? '✅ 该批次为空心挂面，已确认成型'
                      : '该批次为实心挂面，或空心成型未达标准'}
                  </p>
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-stone-100">
                  <Button
                    variant="outline"
                    onClick={() => {
                      if (selectedBatch) {
                        updateBatch(selectedBatch, {
                          environment,
                          dryingTemp: temperature,
                          dryingHumidity: humidity,
                          dryingProgress,
                        });
                      }
                    }}
                  >
                    保存进度
                  </Button>
                  <Button
                    onClick={handleComplete}
                    disabled={dryingProgress < 100}
                  >
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    完成晾晒，下架切面
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              </div>
            ) : (
              <div className="py-20 text-center text-stone-400">
                <Sun className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg">请从左侧选择一个批次</p>
                <p className="text-sm mt-1">进行晾晒拉伸管理</p>
              </div>
            )}
          </Card.Content>
        </Card>
      </div>
    </div>
  );
}
