'use client';

import Counter from '@/components/Counter';
import ThemeToggle from '@/components/ThemeToggle';
import TodoList from '@/components/TodoList';
import { motion } from 'motion/react';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      {/* 头部区域 */}
      <div className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="relative px-6 py-16 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-4xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-6xl">
                Next.js 现代化
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  启动模板
                </span>
              </h1>
              <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
                集成 Motion 动画、Zustand 状态管理、Tailwind CSS v4 和 TypeScript 的生产就绪模板
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-10 flex flex-col items-center justify-center gap-6"
            >
              <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                <div className="flex items-center space-x-1">
                  <span className="h-2 w-2 rounded-full bg-green-500"></span>
                  <span>Motion 动画</span>
                </div>
                <div className="flex items-center space-x-1">
                  <span className="h-2 w-2 rounded-full bg-blue-500"></span>
                  <span>Zustand 状态</span>
                </div>
                <div className="flex items-center space-x-1">
                  <span className="h-2 w-2 rounded-full bg-purple-500"></span>
                  <span>Tailwind CSS v4</span>
                </div>
                <div className="flex items-center space-x-1">
                  <span className="h-2 w-2 rounded-full bg-orange-500"></span>
                  <span>TypeScript</span>
                </div>
                <div className="flex items-center space-x-1">
                  <span className="h-2 w-2 rounded-full bg-pink-500"></span>
                  <span>深色模式</span>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <motion.a
                  href="https://github.com/crper/next-modern-starter"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center space-x-2 rounded-lg bg-gray-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-gray-700 dark:bg-gray-100 dark:text-gray-900 dark:hover:bg-gray-300"
                >
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                  <span>查看源码</span>
                </motion.a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* 功能演示区域 */}
      <div className="px-6 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-12 text-center"
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">功能演示</h2>
            <p className="mt-4 text-gray-600 dark:text-gray-300">
              体验 Motion 动画、Zustand 状态管理和 clsx 条件样式的强大功能
            </p>
          </motion.div>

          <div className="grid gap-8 lg:grid-cols-2 xl:grid-cols-3">
            <Counter />
            <TodoList />
            <ThemeToggle />
          </div>
        </div>
      </div>

      {/* 快速开始指南 - 精简版 */}
      <div className="bg-white dark:bg-gray-800 px-6 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-center text-3xl font-bold text-gray-900 dark:text-white">
            快速开始
          </h2>

          <div className="rounded-lg border border-gray-200 bg-gray-50 p-6 dark:border-gray-700 dark:bg-gray-900">
            <div className="space-y-4 font-mono text-sm">
              <div className="text-gray-600 dark:text-gray-400"># 克隆项目</div>
              <div className="text-gray-900 dark:text-gray-100">
                git clone https://github.com/crper/next-modern-starter.git
              </div>

              <div className="text-gray-600 dark:text-gray-400"># 安装依赖</div>
              <div className="text-gray-900 dark:text-gray-100">
                cd next-modern-starter && pnpm install
              </div>

              <div className="text-gray-600 dark:text-gray-400"># 启动开发服务器</div>
              <div className="text-gray-900 dark:text-gray-100">pnpm dev</div>
            </div>
          </div>

          <div className="mt-8 text-center text-sm text-gray-500 dark:text-gray-400">
            推送到 GitHub 自动部署到 GitHub Pages • 支持 Vercel 一键部署
          </div>
        </div>
      </div>

      {/* 精简的底部信息 */}
      <div className="px-6 py-8 text-center text-sm text-gray-500 dark:text-gray-400">
        <p>
          MIT 许可证 •
          <a
            href="https://github.com/crper/next-modern-starter"
            className="underline hover:text-gray-700 dark:hover:text-gray-300"
          >
            GitHub
          </a>
        </p>
      </div>
    </main>
  );
}
