'use client';

import { useTaskStore } from '@/store';
import clsx from 'clsx';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';

/**
 * 待办事项列表组件
 * @description 展示了任务管理功能，包含添加、删除、完成任务和过滤功能
 * @features
 * - 使用 Zustand 进行状态管理，支持任务持久化
 * - 使用 Motion 实现流畅的进入/退出动画
 * - 使用 clsx 管理条件样式
 * - 支持任务过滤（全部/进行中/已完成）
 * @returns {JSX.Element} 待办事项列表组件
 */
export default function TodoList() {
  const { tasks, addTask, toggleTask, removeTask } = useTaskStore();
  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');

  /**
   * 处理表单提交，添加新任务
   * @param {React.FormEvent} e - 表单事件
   */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      addTask(inputValue.trim());
      setInputValue('');
    }
  };

  /**
   * 根据当前过滤条件筛选任务
   */
  const filteredTodos = tasks.filter(task => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  /**
   * 生成过滤按钮的样式类
   * @param {boolean} isActive - 按钮是否处于激活状态
   * @returns {string} 样式类字符串
   */
  const filterButtonClass = (isActive: boolean) =>
    clsx('px-3 py-1 text-sm rounded-md transition-colors', {
      'bg-primary text-primary-foreground': isActive,
      'text-muted-foreground hover:bg-muted': !isActive,
    });

  /**
   * 生成任务项的样式类
   * @param {boolean} completed - 任务是否已完成
   * @returns {string} 样式类字符串
   */
  const todoItemClass = (completed: boolean) =>
    clsx('flex items-center space-x-3 rounded-lg p-3 transition-all', {
      'bg-muted/50': !completed,
      'bg-emerald-100 dark:bg-emerald-900/20': completed,
    });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="rounded-lg border border-border bg-card p-6 shadow-sm"
    >
      <h2 className="mb-4 text-xl font-semibold text-card-foreground">待办事项</h2>
      <p className="mb-6 text-sm text-muted-foreground">
        使用 AnimatePresence 实现流畅的添加/删除动画，配合 clsx 管理条件样式
      </p>

      <form onSubmit={handleSubmit} className="mb-6">
        <div className="flex space-x-2">
          <input
            type="text"
            value={inputValue}
            onChange={e => setInputValue(e.target.value)}
            placeholder="添加新的待办事项..."
            className={clsx(
              'flex-1 rounded-lg border px-4 py-2 text-sm transition-colors',
              'border-input bg-background placeholder:text-muted-foreground',
              'focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2'
            )}
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className={clsx(
              'rounded-lg px-6 py-2 text-sm font-medium transition-colors',
              'bg-primary text-primary-foreground hover:bg-primary/90',
              'focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
              {
                'opacity-50 cursor-not-allowed': !inputValue.trim(),
              }
            )}
            disabled={!inputValue.trim()}
          >
            添加
          </motion.button>
        </div>
      </form>

      {/* 过滤器 */}
      <div className="mb-4 flex space-x-2">
        <button onClick={() => setFilter('all')} className={filterButtonClass(filter === 'all')}>
          全部 ({tasks.length})
        </button>
        <button
          onClick={() => setFilter('active')}
          className={filterButtonClass(filter === 'active')}
        >
          进行中 ({tasks.filter(t => !t.completed).length})
        </button>
        <button
          onClick={() => setFilter('completed')}
          className={filterButtonClass(filter === 'completed')}
        >
          已完成 ({tasks.filter(t => t.completed).length})
        </button>
      </div>

      <div className="space-y-2">
        <AnimatePresence mode="popLayout">
          {filteredTodos.map(todo => (
            <motion.div
              key={todo.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
              className={todoItemClass(todo.completed)}
            >
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTask(todo.id)}
                className={clsx(
                  'h-4 w-4 rounded',
                  'border-input text-primary',
                  'focus:ring-2 focus:ring-ring focus:ring-offset-2'
                )}
              />
              <span
                className={clsx('flex-1 text-sm transition-all', {
                  'line-through text-muted-foreground': todo.completed,
                  'text-card-foreground': !todo.completed,
                })}
              >
                {todo.text}
              </span>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => removeTask(todo.id)}
                className={clsx('text-destructive hover:text-destructive/80 transition-colors')}
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  />
                </svg>
              </motion.button>
            </motion.div>
          ))}
        </AnimatePresence>

        {filteredTodos.length === 0 && (
          <div className={clsx('text-center py-8 text-muted-foreground', 'text-sm')}>
            {filter === 'all' && '暂无待办事项'}
            {filter === 'active' && '没有进行中的事项'}
            {filter === 'completed' && '没有已完成的事项'}
          </div>
        )}
      </div>
    </motion.div>
  );
}
