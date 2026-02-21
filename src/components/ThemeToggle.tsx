import { useTheme } from '../contexts/ThemeContext';
import { SunOutlined, MoonOutlined } from '@ant-design/icons';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="theme-toggle"
      title={theme === 'light' ? '切换到深色模式' : '切换到浅色模式'}
    >
      {theme === 'light' ? <MoonOutlined /> : <SunOutlined />}
    </button>
  );
}
