'use client';

import clsx from 'clsx';
import { motion } from 'motion/react';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

/**
 * 主题切换组件
 * @description 提供浅色、深色和系统主题的切换功能
 * @features
 * - 支持三种主题模式：浅色、深色、系统
 * - 主题选择会自动保存到 localStorage
 * - 使用 Motion 添加交互动画
 * - 避免 SSR hydration 错误
 * @returns {JSX.Element} 主题切换器组件
 */
export default function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  /**
   * 组件挂载后设置 mounted 状态
   * 避免服务器端渲染和客户端渲染不一致的问题
   */
  useEffect(() => {
    setMounted(true);
  }, []);

  /**
   * 可用的主题选项
   */
  const themes = [
    { value: 'light', label: '浅色', icon: '☀️' },
    { value: 'dark', label: '深色', icon: '🌙' },
    { value: 'system', label: '系统', icon: '💻' },
  ] as const;

  /**
   * 在客户端挂载之前，返回一个静态占位符
   * 避免 hydration 错误
   */
  if (!mounted) {
    return (
      <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
        <h2 className="mb-4 text-xl font-semibold text-card-foreground">主题切换</h2>
        <div className="flex space-x-2">
          {themes.map(themeOption => (
            <div
              key={themeOption.value}
              className="flex flex-col items-center space-y-1 rounded-lg p-3 text-sm font-medium bg-muted text-muted-foreground"
            >
              <span className="text-lg">{themeOption.icon}</span>
              <span>{themeOption.label}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="rounded-lg border border-border bg-card p-6 shadow-sm"
    >
      <h2 className="mb-4 text-xl font-semibold text-card-foreground">主题切换</h2>

      <div className="flex space-x-2">
        {themes.map(themeOption => (
          <motion.button
            key={themeOption.value}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setTheme(themeOption.value)}
            className={clsx(
              'flex flex-col items-center space-y-1 rounded-lg p-3 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2',
              {
                'bg-primary text-primary-foreground': theme === themeOption.value,
                'bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground':
                  theme !== themeOption.value,
              }
            )}
          >
            <span className="text-lg">{themeOption.icon}</span>
            <span>{themeOption.label}</span>
          </motion.button>
        ))}
      </div>

      {/* 显示当前主题信息 */}
      <div className="mt-4 text-sm text-muted-foreground">
        当前主题:
        <span className="font-medium">{themes.find(t => t.value === theme)?.label || '系统'}</span>
        {theme === 'system' && mounted && (
          <span className="ml-2">(当前系统为: {resolvedTheme === 'dark' ? '深色' : '浅色'})</span>
        )}
      </div>
    </motion.div>
  );
}
