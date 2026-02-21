import { useEffect, useState } from 'react';
import ReactECharts from 'echarts-for-react';
import { useTheme } from '../contexts/ThemeContext';
import { subscribeToProductSales } from '../api/salesData';
import type { ProductSales } from '../api/salesData';

export function ProductRankingChart() {
  const { theme } = useTheme();
  const [data, setData] = useState<ProductSales[]>([]);

  useEffect(() => {
    const cleanup = subscribeToProductSales(setData);
    return cleanup;
  }, []);

  const option = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      backgroundColor: theme === 'dark' ? '#1f1f1f' : '#fff',
      borderColor: theme === 'dark' ? '#333' : '#ddd',
      textStyle: { color: theme === 'dark' ? '#fff' : '#333' },
    },
    grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
    xAxis: {
      type: 'value',
      axisLine: { lineStyle: { color: theme === 'dark' ? '#444' : '#ccc' } },
      axisLabel: { color: theme === 'dark' ? '#888' : '#666' },
      splitLine: { lineStyle: { color: theme === 'dark' ? '#222' : '#eee' } },
    },
    yAxis: {
      type: 'category',
      data: data.map(d => d.name).reverse(),
      axisLine: { lineStyle: { color: theme === 'dark' ? '#444' : '#ccc' } },
      axisLabel: { 
        color: theme === 'dark' ? '#888' : '#666',
        fontSize: 11,
      },
    },
    series: [{
      type: 'bar',
      data: data.map(d => d.sales).reverse(),
      barWidth: '60%',
      itemStyle: {
        color: (params: { dataIndex: number }) => {
          const colors = ['#f5222d', '#fa541c', '#faad14', '#52c41a', '#1890ff', '#722ed1', '#eb2f96', '#13c2c2'];
          return colors[params.dataIndex % colors.length];
        },
        borderRadius: [0, 4, 4, 0]
      },
      animationDuration: 500,
    }]
  };

  return <ReactECharts option={option} style={{ height: '300px' }} />;
}
