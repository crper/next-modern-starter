'use client';

import { useCounterStore } from '@/store';
import clsx from 'clsx';
import { motion } from 'motion/react';

/**
 * 计数器组件
 * @description 展示了 Zustand 状态管理、Motion 动画和 clsx 条件样式的使用
 * @example
 * ```tsx
 * <Counter />
 * ```
 * @returns {JSX.Element} 计数器组件
 */
export default function Counter() {
  const { count, increment, decrement, reset } = useCounterStore();

  /**
   * 根据计数值动态设置显示样式
   * - 正数：绿色
   * - 负数：红色
   * - 零：默认颜色
   */
  const countDisplayClass = clsx('text-6xl font-bold', {
    'text-emerald-600 dark:text-emerald-400': count > 0,
    'text-rose-600 dark:text-rose-400': count < 0,
    'text-muted-foreground': count === 0,
  });

  /**
   * 按钮基础样式类
   */
  const buttonBaseClass =
    'rounded-lg px-6 py-3 text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="rounded-lg border border-border bg-card p-6 shadow-sm"
    >
      <h2 className="mb-4 text-xl font-semibold text-card-foreground">计数器演示</h2>
      <p className="mb-6 text-sm text-muted-foreground">
        使用 Zustand 状态管理和 Motion 动画，配合 clsx 实现条件样式
      </p>

      <div className="mb-8 text-center">
        <motion.div
          key={count}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.2 }}
          className={countDisplayClass}
        >
          {count}
        </motion.div>
        <div className="mt-2 text-sm text-muted-foreground">
          {count > 0 ? '正数' : count < 0 ? '负数' : '零'}
        </div>
      </div>

      <div className="flex space-x-3">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={increment}
          className={clsx(
            buttonBaseClass,
            'bg-primary text-primary-foreground hover:bg-primary/90 focus:ring-primary'
          )}
        >
          + 增加
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={decrement}
          className={clsx(
            buttonBaseClass,
            'bg-destructive text-destructive-foreground hover:bg-destructive/90 focus:ring-destructive'
          )}
        >
          - 减少
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={reset}
          className={clsx(
            buttonBaseClass,
            'bg-secondary text-secondary-foreground hover:bg-secondary/80 focus:ring-secondary',
            {
              'opacity-50 cursor-not-allowed': count === 0,
            }
          )}
          disabled={count === 0}
        >
          重置
        </motion.button>
      </div>
    </motion.div>
  );
}
