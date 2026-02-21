import { useEffect, useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { subscribeToCurrentStats } from '../api/salesData';
import { 
  DollarOutlined, 
  ShoppingCartOutlined, 
  TeamOutlined, 
  RiseOutlined 
} from '@ant-design/icons';
import { motion } from 'framer-motion';

interface Stats {
  totalRevenue: number;
  totalOrders: number;
  totalCustomers: number;
  conversionRate: number;
}

export function StatsCards() {
  const { theme } = useTheme();
  const [stats, setStats] = useState<Stats>({
    totalRevenue: 0,
    totalOrders: 0,
    totalCustomers: 0,
    conversionRate: 0,
  });

  useEffect(() => {
    const cleanup = subscribeToCurrentStats(setStats);
    return cleanup;
  }, []);

  const cards = [
    {
      title: '总收入',
      value: `¥${(stats.totalRevenue / 10000).toFixed(1)}万`,
      icon: <DollarOutlined />,
      color: '#1890ff',
      change: '+12.5%',
    },
    {
      title: '总订单',
      value: stats.totalOrders.toLocaleString(),
      icon: <ShoppingCartOutlined />,
      color: '#52c41a',
      change: '+8.2%',
    },
    {
      title: '客户数',
      value: stats.totalCustomers.toLocaleString(),
      icon: <TeamOutlined />,
      color: '#722ed1',
      change: '+5.3%',
    },
    {
      title: '转化率',
      value: `${stats.conversionRate}%`,
      icon: <RiseOutlined />,
      color: '#faad14',
      change: '+2.1%',
    },
  ];

  return (
    <div className="stats-grid">
      {cards.map((card, index) => (
        <motion.div
          key={card.title}
          className={`stat-card ${theme}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <div className="stat-icon" style={{ backgroundColor: `${card.color}20`, color: card.color }}>
            {card.icon}
          </div>
          <div className="stat-content">
            <div className="stat-title">{card.title}</div>
            <div className="stat-value">{card.value}</div>
            <div className="stat-change" style={{ color: card.color }}>
              {card.change}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
