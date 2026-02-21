import { useEffect, useState } from 'react';
import ReactECharts from 'echarts-for-react';
import { useTheme } from '../contexts/ThemeContext';
import { subscribeToSalesData } from '../api/salesData';
import type { SalesData } from '../api/salesData';

export function OrdersChart() {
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
      axisLabel: { color: theme === 'dark' ? '#888' : '#666' },
      splitLine: { lineStyle: { color: theme === 'dark' ? '#222' : '#eee' } },
    },
    series: [{
      data: data.map(d => d.orders),
      type: 'bar',
      barWidth: '60%',
      itemStyle: {
        color: {
          type: 'linear',
          x: 0, y: 0, x2: 0, y2: 1,
          colorStops: [
            { offset: 0, color: '#52c41a' },
            { offset: 1, color: '#95de64' }
          ]
        },
        borderRadius: [4, 4, 0, 0]
      },
      animationDuration: 500,
    }]
  };

  return <ReactECharts option={option} style={{ height: '300px' }} />;
}
