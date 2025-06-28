'use client';

import { useEffect } from 'react';

/**
 * 全局错误页面
 * 当应用程序出现未处理的错误时显示
 */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // 仅在开发环境输出错误信息
    if (process.env.NODE_ENV === 'development') {
      console.error(error);
    }
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-4">出现了一些问题！</h2>
        <p className="text-gray-600 mb-6">很抱歉，页面加载时出现了错误。</p>
        <button
          onClick={reset}
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition-colors"
        >
          重试
        </button>
      </div>
    </div>
  );
}
