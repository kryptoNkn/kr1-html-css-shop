export const tradeModels = [
  {
    id: 'iphone-13',
    name: 'iPhone 13',
    memories: [
      { id: '128', name: '128 ГБ', base: 18000 },
      { id: '256', name: '256 ГБ', base: 21000 },
    ],
  },
  {
    id: 'iphone-14',
    name: 'iPhone 14',
    memories: [
      { id: '128', name: '128 ГБ', base: 24000 },
      { id: '256', name: '256 ГБ', base: 28000 },
    ],
  },
  {
    id: 'iphone-15',
    name: 'iPhone 15',
    memories: [
      { id: '128', name: '128 ГБ', base: 34000 },
      { id: '256', name: '256 ГБ', base: 39000 },
    ],
  },
  {
    id: 'iphone-16',
    name: 'iPhone 16',
    memories: [
      { id: '128', name: '128 ГБ', base: 46000 },
      { id: '256', name: '256 ГБ', base: 52000 },
    ],
  },
  {
    id: 'ipad-10',
    name: 'iPad 10',
    memories: [
      { id: '64', name: '64 ГБ', base: 16000 },
      { id: '256', name: '256 ГБ', base: 22000 },
    ],
  },
  {
    id: 'air-m1',
    name: 'MacBook Air M1',
    memories: [
      { id: '256', name: '256 ГБ', base: 42000 },
      { id: '512', name: '512 ГБ', base: 48000 },
    ],
  },
  {
    id: 'watch-s9',
    name: 'Apple Watch Series 9',
    memories: [{ id: 'gps', name: 'GPS', base: 14000 }],
  },
];

export const tradeConditions = [
  { id: 'perfect', name: 'Отличное', factor: 1 },
  { id: 'good', name: 'Хорошее', factor: 0.82 },
  { id: 'used', name: 'Следы использования', factor: 0.64 },
  { id: 'repair', name: 'Нужен ремонт', factor: 0.4 },
];

export function quoteTradeIn(modelId, memoryId, conditionId) {
  const model = tradeModels.find((item) => item.id === modelId);
  const memory = model?.memories.find((item) => item.id === memoryId);
  const condition = tradeConditions.find((item) => item.id === conditionId);
  if (!model || !memory || !condition) return null;
  return {
    modelId,
    memoryId,
    conditionId,
    value: Math.round((memory.base * condition.factor) / 100) * 100,
    label: `${model.name}, ${memory.name}, ${condition.name.toLowerCase()}`,
  };
}
