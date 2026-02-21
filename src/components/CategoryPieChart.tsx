import { useEffect, useState } from 'react';
import ReactECharts from 'echarts-for-react';
import { useTheme } from '../contexts/ThemeContext';
import { subscribeToCategorySales } from '../api/salesData';
import type { CategoryData } from '../api/salesData';

export function CategoryPieChart() {
  const { theme } = useTheme();
  const [data, setData] = useState<CategoryData[]>([]);

  useEffect(() => {
    const cleanup = subscribeToCategorySales(setData);
    return cleanup;
  }, []);

  const colors = ['#1890ff', '#52c41a', '#faad14', '#f5222d'];

  const option = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'item',
      formatter: '{b}: ¥{c} ({d}%)',
      backgroundColor: theme === 'dark' ? '#1f1f1f' : '#fff',
      borderColor: theme === 'dark' ? '#333' : '#ddd',
      textStyle: { color: theme === 'dark' ? '#fff' : '#333' },
    },
    legend: {
      orient: 'vertical',
      right: '5%',
      top: 'center',
      textStyle: { color: theme === 'dark' ? '#888' : '#666' },
    },
    series: [{
      type: 'pie',
      radius: ['40%', '70%'],
      center: ['35%', '50%'],
      avoidLabelOverlap: false,
      itemStyle: {
        borderRadius: 8,
        borderColor: theme === 'dark' ? '#1a1a1a' : '#fff',
        borderWidth: 2,
      },
      label: { show: false },
      emphasis: {
        label: {
          show: true,
          fontSize: 14,
          fontWeight: 'bold',
          color: theme === 'dark' ? '#fff' : '#333',
        }
      },
      labelLine: { show: false },
      data: data.map((d, i) => ({
        value: d.revenue,
        name: d.category,
        itemStyle: { color: colors[i % colors.length] }
      })),
      animationType: 'scale',
      animationDuration: 500,
    }]
  };

  return <ReactECharts option={option} style={{ height: '300px' }} />;
}
