'use client';

import type { ThemeProviderProps } from 'next-themes';
import { ThemeProvider as NextThemesProvider } from 'next-themes';

/**
 * 主题提供者组件
 * @description 封装 next-themes 的 ThemeProvider，为应用提供主题切换功能
 * @param {ThemeProviderProps} props - next-themes 的配置属性
 * @param {React.ReactNode} props.children - 子组件
 * @param {string} [props.attribute='class'] - 主题属性，默认为 'class'
 * @param {string} [props.defaultTheme='system'] - 默认主题
 * @param {boolean} [props.enableSystem=true] - 是否启用系统主题检测
 * @param {boolean} [props.disableTransitionOnChange=false] - 切换主题时是否禁用过渡动画
 * @returns {JSX.Element} 包装了主题功能的子组件
 */
export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return (
    <NextThemesProvider attribute="class" enableSystem disableTransitionOnChange {...props}>
      {children}
    </NextThemesProvider>
  );
}
