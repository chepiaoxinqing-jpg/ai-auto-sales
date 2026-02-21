import { useEffect, useState } from 'react';
import ReactECharts from 'echarts-for-react';
import { useTheme } from '../contexts/ThemeContext';
import { subscribeToSalesData } from '../api/salesData';
import type { SalesData } from '../api/salesData';

export function RevenueChart() {
  const { theme } = useTheme();
  const [data, setData] = useState<SalesData[]>([]);

  useEffect(() => {
    const cleanup = subscribeToSalesData(setData);
    return cleanup;
  }, []);

  const option = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'axis',
      backgroundColor: theme === 'dark' ? '#1f1f1f' : '#fff',
      borderColor: theme === 'dark' ? '#333' : '#ddd',
      textStyle: { color: theme === 'dark' ? '#fff' : '#333' },
    },
    grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
    xAxis: {
      type: 'category',
      data: data.map(d => d.date.slice(5)),
      axisLine: { lineStyle: { color: theme === 'dark' ? '#444' : '#ccc' } },
      axisLabel: { color: theme === 'dark' ? '#888' : '#666' },
    },
    yAxis: {
      type: 'value',
      axisLine: { lineStyle: { color: theme === 'dark' ? '#444' : '#ccc' } },
      axisLabel: { 
        color: theme === 'dark' ? '#888' : '#666',
        formatter: (v: number) => `¥${(v/1000).toFixed(0)}k`
      },
      splitLine: { lineStyle: { color: theme === 'dark' ? '#222' : '#eee' } },
    },
    series: [{
      data: data.map(d => d.revenue),
      type: 'line',
      smooth: true,
      lineStyle: { color: '#1890ff', width: 3 },
      areaStyle: {
        color: {
          type: 'linear',
          x: 0, y: 0, x2: 0, y2: 1,
          colorStops: [
            { offset: 0, color: 'rgba(24,144,255,0.4)' },
            { offset: 1, color: 'rgba(24,144,255,0.05)' }
          ]
        }
      },
      itemStyle: { color: '#1890ff' },
      animationDuration: 500,
    }]
  };

  return <ReactECharts option={option} style={{ height: '300px' }} />;
}
