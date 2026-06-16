import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '@/store/useAppStore';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { StatusBadge } from '@/components/ui/StatusBadge';
import {
  Wheat,
  Droplets,
  Scale,
  Plus,
  Clock,
  User,
  ChefHat,
  Calculator,
  ArrowRight,
} from 'lucide-react';

export default function Mixing() {
  const navigate = useNavigate();
  const { batches, recipes, addBatch, updateBatchStatus } = useAppStore();
  const [selectedRecipe, setSelectedRecipe] = useState(recipes[0]);
  const [flourAmount, setFlourAmount] = useState(50);
  const [showForm, setShowForm] = useState(false);

  const mixingBatches = batches.filter((b) => b.status === 'mixing');
  const recentBatches = batches.filter((b) => b.status !== 'mixing').slice(0, 5);

  const saltAmount = (flourAmount * selectedRecipe.saltRatio).toFixed(2);
  const waterAmount = (flourAmount * selectedRecipe.waterRatio).toFixed(2);

  const handleCreateBatch = () => {
    const now = new Date();
    const dateStr = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`;
    const todayCount = batches.filter((b) => b.createdAt.startsWith(dateStr.replace(/(\d{4})(\d{2})(\d{2})/, '$1/$2/$3'))).length;
    const batchNo = `GM${dateStr}${String(batches.length + 1).padStart(3, '0')}`;

    const newBatch = {
      batchNo,
      recipeId: selectedRecipe.id,
      recipeName: selectedRecipe.name,
      status: 'mixing' as const,
      createdAt: now.toLocaleString('zh-CN'),
      operator: '李师傅',
      flourAmount,
      saltAmount: parseFloat(saltAmount),
      waterAmount: parseFloat(waterAmount),
      kneadingMinutes: selectedRecipe.kneadingMinutes,
      restingMinutes: selectedRecipe.restingMinutes,
      flourType: selectedRecipe.flourType,
    };

    addBatch(newBatch as any);
    setShowForm(false);
  };

  const handleGoToKneading = (batchNo: string) => {
    updateBatchStatus(batchNo, 'kneading');
    navigate('/kneading');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center">
            <Wheat className="w-6 h-6 text-amber-600" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-stone-800">原料配粉</h2>
            <p className="text-sm text-stone-500">面粉配比、盐量计算与配料记录</p>
          </div>
        </div>
        <Button onClick={() => setShowForm(!showForm)}>
          <Plus className="w-4 h-4 mr-2" />
          新建配料
        </Button>
      </div>

      {showForm && (
        <Card className="animate-slideDown">
          <Card.Header>
            <Card.Title>
              <span className="flex items-center gap-2">
                <Calculator className="w-5 h-5 text-amber-600" />
                配料计算器
              </span>
            </Card.Title>
            <Card.Description>选择配方，输入面粉量，自动计算盐和水的用量</Card.Description>
          </Card.Header>
          <Card.Content>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">
                  选择配方
                </label>
                <div className="space-y-2">
                  {recipes.map((recipe) => (
                    <button
                      key={recipe.id}
                      onClick={() => setSelectedRecipe(recipe)}
                      className={`w-full p-3 rounded-lg border-2 text-left transition-all ${
                        selectedRecipe.id === recipe.id
                          ? 'border-amber-500 bg-amber-50'
                          : 'border-stone-200 hover:border-stone-300'
                      }`}
                    >
                      <p className="font-medium text-stone-800">{recipe.name}</p>
                      <p className="text-xs text-stone-500 mt-1">{recipe.description}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-2">
                    面粉用量 (公斤)
                  </label>
                  <div className="relative">
                    <Wheat className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
                    <input
                      type="number"
                      value={flourAmount}
                      onChange={(e) => setFlourAmount(parseFloat(e.target.value) || 0)}
                      className="w-full pl-10 pr-4 py-2.5 border border-stone-200 rounded-lg focus:ring-2 focus:ring-amber-400 focus:border-transparent"
                    />
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="100"
                    value={flourAmount}
                    onChange={(e) => setFlourAmount(parseFloat(e.target.value))}
                    className="w-full mt-3 accent-amber-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-stone-50 rounded-lg p-4">
                    <div className="flex items-center gap-2 text-stone-500 mb-1">
                      <Scale className="w-4 h-4" />
                      <span className="text-xs">盐用量</span>
                    </div>
                    <p className="text-xl font-bold text-stone-800">
                      {saltAmount} <span className="text-sm font-normal">kg</span>
                    </p>
                    <p className="text-xs text-stone-400 mt-1">
                      比例 {(selectedRecipe.saltRatio * 100).toFixed(1)}%
                    </p>
                  </div>

                  <div className="bg-stone-50 rounded-lg p-4">
                    <div className="flex items-center gap-2 text-stone-500 mb-1">
                      <Droplets className="w-4 h-4" />
                      <span className="text-xs">水用量</span>
                    </div>
                    <p className="text-xl font-bold text-stone-800">
                      {waterAmount} <span className="text-sm font-normal">kg</span>
                    </p>
                    <p className="text-xs text-stone-400 mt-1">
                      比例 {(selectedRecipe.waterRatio * 100).toFixed(1)}%
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-5 border border-amber-100">
                <h4 className="font-medium text-stone-800 mb-3 flex items-center gap-2">
                  <ChefHat className="w-5 h-5 text-amber-600" />
                  配方工艺参数
                </h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-stone-500">面粉类型</span>
                    <span className="text-sm font-medium text-stone-700">{selectedRecipe.flourType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-stone-500">和面时间</span>
                    <span className="text-sm font-medium text-stone-700">{selectedRecipe.kneadingMinutes} 分钟</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-stone-500">醒面时间</span>
                    <span className="text-sm font-medium text-stone-700">{selectedRecipe.restingMinutes} 分钟</span>
                  </div>
                  <div className="border-t border-amber-200 pt-3 mt-3">
                    <Button className="w-full" onClick={handleCreateBatch}>
                      确认配料并开始
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </Card.Content>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <Card.Header>
            <Card.Title>正在配料</Card.Title>
            <Card.Description>当前进行中的配料批次</Card.Description>
          </Card.Header>
          <Card.Content className="p-0">
            {mixingBatches.length === 0 ? (
              <div className="py-12 text-center text-stone-400">
                <Wheat className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>暂无正在配料的批次</p>
                <p className="text-sm mt-1">点击上方"新建配料"开始</p>
              </div>
            ) : (
              <div className="divide-y divide-stone-100">
                {mixingBatches.map((batch) => (
                <div key={batch.batchNo} className="p-4 hover:bg-stone-50 transition-colors">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-medium text-stone-800">{batch.batchNo}</p>
                      <p className="text-sm text-stone-500">{batch.recipeName}</p>
                    </div>
                    <StatusBadge status={batch.status} />
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                    <div className="bg-stone-50 rounded-lg py-2">
                      <p className="text-lg font-bold text-amber-600">{batch.flourAmount}</p>
                      <p className="text-xs text-stone-500">面粉 (kg)</p>
                    </div>
                    <div className="bg-stone-50 rounded-lg py-2">
                      <p className="text-lg font-bold text-stone-600">{batch.saltAmount}</p>
                      <p className="text-xs text-stone-500">盐 (kg)</p>
                    </div>
                    <div className="bg-stone-50 rounded-lg py-2">
                      <p className="text-lg font-bold text-blue-600">{batch.waterAmount}</p>
                      <p className="text-xs text-stone-500">水 (kg)</p>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-sm">
                    <div className="flex items-center gap-4 text-stone-500">
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {batch.createdAt}
                      </span>
                      <span className="flex items-center gap-1">
                        <User className="w-4 h-4" />
                        {batch.operator}
                      </span>
                    </div>
                    <Button
                      size="sm"
                      onClick={() => handleGoToKneading(batch.batchNo)}
                    >
                      进入和面
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </Button>
                  </div>
                </div>
              ))}
              </div>
            )}
          </Card.Content>
        </Card>

        <Card>
          <Card.Header>
            <Card.Title>最近配料记录</Card.Title>
            <Card.Description>历史配料批次记录</Card.Description>
          </Card.Header>
          <Card.Content className="p-0">
            <div className="divide-y divide-stone-100">
              {recentBatches.map((batch) => (
                <div key={batch.batchNo} className="p-4 hover:bg-stone-50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-stone-800">{batch.batchNo}</p>
                      <p className="text-sm text-stone-500">{batch.recipeName}</p>
                    </div>
                    <StatusBadge status={batch.status} />
                  </div>
                  <div className="mt-2 flex items-center gap-4 text-sm text-stone-500">
                    <span>面粉: {batch.flourAmount}kg</span>
                    <span>盐: {batch.saltAmount}kg</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {batch.createdAt}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Card.Content>
        </Card>
      </div>
    </div>
  );
}
