import Link from 'next/link';

/**
 * 404 页面 - 找不到页面
 * 当用户访问不存在的页面时显示
 */
export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">页面未找到</h2>
        <p className="text-gray-600 mb-8">很抱歉，您访问的页面不存在。</p>
        <Link
          href="/"
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition-colors"
        >
          返回首页
        </Link>
      </div>
    </div>
  );
}
