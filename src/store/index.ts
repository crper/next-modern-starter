import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

/**
 * 计数器状态接口
 * @interface CounterState
 * @property {number} count - 当前计数值
 * @property {() => void} increment - 增加计数
 * @property {() => void} decrement - 减少计数
 * @property {() => void} reset - 重置计数为0
 */
interface CounterState {
  count: number;
  increment: () => void;
  decrement: () => void;
  reset: () => void;
}

/**
 * 任务接口
 * @interface Task
 * @property {string} id - 任务唯一标识
 * @property {string} text - 任务内容
 * @property {boolean} completed - 任务是否完成
 */
interface Task {
  id: string;
  text: string;
  completed: boolean;
}

/**
 * 任务状态接口
 * @interface TaskState
 * @property {Task[]} tasks - 任务列表
 * @property {(text: string) => void} addTask - 添加新任务
 * @property {(id: string) => void} toggleTask - 切换任务完成状态
 * @property {(id: string) => void} removeTask - 删除任务
 */
interface TaskState {
  tasks: Task[];
  addTask: (text: string) => void;
  toggleTask: (id: string) => void;
  removeTask: (id: string) => void;
}

/**
 * 计数器 Store
 * @description 使用 Zustand 创建的计数器状态管理
 * @features
 * - 支持增加、减少、重置操作
 * - 集成 Redux DevTools 调试
 * - 不使用持久化存储
 */
export const useCounterStore = create<CounterState>()(
  devtools(
    set => ({
      count: 0,
      increment: () => set(state => ({ count: state.count + 1 }), false, 'increment'),
      decrement: () => set(state => ({ count: state.count - 1 }), false, 'decrement'),
      reset: () => set({ count: 0 }, false, 'reset'),
    }),
    { name: 'counter-store' }
  )
);

/**
 * 任务管理 Store
 * @description 使用 Zustand 创建的任务状态管理
 * @features
 * - 支持添加、删除、切换完成状态
 * - 集成 Redux DevTools 调试
 * - 使用 localStorage 持久化存储
 * - 自动生成唯一 ID
 */
export const useTaskStore = create<TaskState>()(
  devtools(
    persist(
      set => ({
        tasks: [],
        addTask: text =>
          set(
            state => ({
              tasks: [
                ...state.tasks,
                {
                  id: Date.now().toString(),
                  text,
                  completed: false,
                },
              ],
            }),
            false,
            'addTask'
          ),
        toggleTask: id =>
          set(
            state => ({
              tasks: state.tasks.map(task =>
                task.id === id ? { ...task, completed: !task.completed } : task
              ),
            }),
            false,
            'toggleTask'
          ),
        removeTask: id =>
          set(
            state => ({
              tasks: state.tasks.filter(task => task.id !== id),
            }),
            false,
            'removeTask'
          ),
      }),
      {
        name: 'task-storage', // localStorage 的 key
      }
    ),
    { name: 'task-store' }
  )
);
