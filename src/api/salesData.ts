// 模拟销售数据 - 实时更新
export interface SalesData {
  date: string;
  revenue: number;
  orders: number;
  customers: number;
}

export interface ProductSales {
  name: string;
  sales: number;
}

export interface CategoryData {
  category: string;
  revenue: number;
}

// 生成过去30天的销售数据
function generateDailySales(): SalesData[] {
  const data: SalesData[] = [];
  const today = new Date();
  
  for (let i = 29; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dayOfWeek = date.getDay();
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
    
    // 周末销售较低
    const baseRevenue = isWeekend ? 8000 : 15000;
    const variance = Math.random() * 6000 - 3000;
    
    data.push({
      date: date.toISOString().split('T')[0],
      revenue: Math.round(baseRevenue + variance),
      orders: Math.round((baseRevenue + variance) / 150),
      customers: Math.round((baseRevenue + variance) / 200 + Math.random() * 20),
    });
  }
  return data;
}

// 产品销售数据
function generateProductSales(): ProductSales[] {
  const products = [
    'iPhone 15 Pro',
    'MacBook Pro M3',
    'AirPods Pro',
    'iPad Air',
    'Apple Watch',
    'iMac',
    'Magic Keyboard',
    '显示器',
  ];
  
  return products.map(name => ({
    name,
    sales: Math.round(Math.random() * 500 + 100),
  })).sort((a, b) => b.sales - a.sales);
}

// 类别销售数据
function generateCategorySales(): CategoryData[] {
  return [
    { category: '电子产品', revenue: Math.round(150000 + Math.random() * 50000) },
    { category: '配件', revenue: Math.round(80000 + Math.random() * 30000) },
    { category: '软件', revenue: Math.round(50000 + Math.random() * 20000) },
    { category: '服务', revenue: Math.round(30000 + Math.random() * 15000) },
  ];
}

// 当前统计数据
function generateCurrentStats() {
  return {
    totalRevenue: Math.round(450000 + Math.random() * 50000),
    totalOrders: Math.round(2800 + Math.random() * 300),
    totalCustomers: Math.round(1500 + Math.random() * 200),
    conversionRate: Math.round((3.2 + Math.random() * 1.5) * 10) / 10,
  };
}

// 实时更新回调
type DataCallback<T> = (data: T) => void;

export function subscribeToSalesData(callback: DataCallback<SalesData[]>, interval = 3000) {
  let data = generateDailySales();
  
  const updateData = () => {
    // 更新最后一天的数据，模拟实时变化
    const lastIndex = data.length - 1;
    data[lastIndex] = {
      ...data[lastIndex],
      revenue: Math.round(data[lastIndex].revenue + (Math.random() - 0.5) * 1000),
      orders: data[lastIndex].orders + (Math.random() > 0.7 ? 1 : 0),
      customers: data[lastIndex].customers + (Math.random() > 0.8 ? 1 : 0),
    };
    callback([...data]);
  };
  
  const timer = setInterval(updateData, interval);
  callback(data);
  
  return () => clearInterval(timer);
}

export function subscribeToProductSales(callback: DataCallback<ProductSales[]>, interval = 5000) {
  let data = generateProductSales();
  
  const updateData = () => {
    // 随机更新产品销售数据
    const randomIndex = Math.floor(Math.random() * data.length);
    data[randomIndex] = {
      ...data[randomIndex],
      sales: Math.max(50, data[randomIndex].sales + Math.round((Math.random() - 0.5) * 20)),
    };
    data = [...data].sort((a, b) => b.sales - a.sales);
    callback(data);
  };
  
  const timer = setInterval(updateData, interval);
  callback(data);
  
  return () => clearInterval(timer);
}

export function subscribeToCategorySales(callback: DataCallback<CategoryData[]>, interval = 8000) {
  let data = generateCategorySales();
  
  const updateData = () => {
    data = data.map(item => ({
      ...item,
      revenue: Math.max(20000, item.revenue + Math.round((Math.random() - 0.5) * 5000)),
    }));
    callback([...data]);
  };
  
  const timer = setInterval(updateData, interval);
  callback(data);
  
  return () => clearInterval(timer);
}

export function subscribeToCurrentStats(callback: DataCallback<ReturnType<typeof generateCurrentStats>>, interval = 2000) {
  const updateData = () => {
    callback(generateCurrentStats());
  };
  
  const timer = setInterval(updateData, interval);
  updateData();
  
  return () => clearInterval(timer);
}

// 导出一次性数据生成器
export { generateDailySales, generateProductSales, generateCategorySales, generateCurrentStats };
