import { useTheme } from '../contexts/ThemeContext';
import { ThemeToggle } from './ThemeToggle';
import { StatsCards } from './StatsCards';
import { RevenueChart } from './RevenueChart';
import { OrdersChart } from './OrdersChart';
import { CategoryPieChart } from './CategoryPieChart';
import { ProductRankingChart } from './ProductRankingChart';
import { motion } from 'framer-motion';
import { DashboardOutlined, SyncOutlined } from '@ant-design/icons';

export function Dashboard() {
  const { theme } = useTheme();

  return (
    <div className={`dashboard ${theme}`}>
      <header className="dashboard-header">
        <div className="header-left">
          <h1>
            <DashboardOutlined />
            销售数据仪表盘
          </h1>
          <span className="update-indicator">
            <SyncOutlined spin /> 实时更新中
          </span>
        </div>
        <ThemeToggle />
      </header>

      <main className="dashboard-content">
        <StatsCards />

        <div className="charts-grid">
          <motion.div 
            className="chart-card"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <h3>每日营收趋势</h3>
            <RevenueChart />
          </motion.div>

          <motion.div 
            className="chart-card"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
          >
            <h3>每日订单量</h3>
            <OrdersChart />
          </motion.div>

          <motion.div 
            className="chart-card"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
          >
            <h3>品类销售分布</h3>
            <CategoryPieChart />
          </motion.div>

          <motion.div 
            className="chart-card"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
          >
            <h3>产品销量排行</h3>
            <ProductRankingChart />
          </motion.div>
        </div>
      </main>
    </div>
  );
}
