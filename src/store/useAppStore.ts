import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Task, TaskStatus, View, Habit } from '../types'
import { SAMPLE_TASKS, HABITS_DATA } from '../lib/constants'

interface AppState {
  darkMode: boolean
  sidebarCollapsed: boolean
  activeView: View
  selectedDay: number
  modalTask: Task | null
  editingTask: Task | null
  showAddTaskModal: boolean
  tasks: Task[]
  habits: Habit[]
  toggleDarkMode: () => void
  toggleSidebar: () => void
  setActiveView: (view: View) => void
  setSelectedDay: (day: number) => void
  setModalTask: (task: Task | null) => void
  setEditingTask: (task: Task | null) => void
  setShowAddTaskModal: (show: boolean) => void
  addTask: (task: Omit<Task, 'id'>) => void
  updateTask: (id: number, task: Omit<Task, 'id'>) => void
  updateTaskStatus: (id: number, status: TaskStatus) => void
  deleteTask: (id: number) => void
  addHabit: (habit: Pick<Habit, 'name' | 'icon' | 'category' | 'target'>) => void
  deleteHabit: (id: number) => void
  toggleHabitDay: (id: number, dayIndex: number) => void
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      darkMode: true,
      sidebarCollapsed: false,
      activeView: 'dashboard',
      selectedDay: 0,
      modalTask: null,
      editingTask: null,
      showAddTaskModal: false,
      tasks: SAMPLE_TASKS,
      habits: HABITS_DATA,

      toggleDarkMode: () => set((s) => ({ darkMode: !s.darkMode })),
      toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
      setActiveView: (view) => set({ activeView: view }),
      setSelectedDay: (day) => set({ selectedDay: day }),
      setModalTask: (task) => set({ modalTask: task }),
      setEditingTask: (task) => set({ editingTask: task }),
      setShowAddTaskModal: (show) => set({ showAddTaskModal: show }),

      addTask: (task) => set((s) => ({
        tasks: [...s.tasks, { ...task, id: Date.now() + Math.floor(Math.random() * 1000) }],
      })),

      updateTask: (id, task) => set((s) => {
        const updatedTask = { ...task, id }
        return {
          tasks: s.tasks.map(t => t.id === id ? updatedTask : t),
          modalTask: s.modalTask?.id === id ? updatedTask : s.modalTask,
          editingTask: s.editingTask?.id === id ? updatedTask : s.editingTask,
        }
      }),

      updateTaskStatus: (id, status) => set((s) => ({
        tasks: s.tasks.map(t => t.id === id ? { ...t, status } : t),
        modalTask: s.modalTask?.id === id ? { ...s.modalTask, status } : s.modalTask,
        editingTask: s.editingTask?.id === id ? { ...s.editingTask, status } : s.editingTask,
      })),

      deleteTask: (id) => set((s) => ({
        tasks: s.tasks.filter(t => t.id !== id),
        modalTask: s.modalTask?.id === id ? null : s.modalTask,
        editingTask: s.editingTask?.id === id ? null : s.editingTask,
      })),

      addHabit: (habit) => set((s) => ({
        habits: [...s.habits, {
          ...habit,
          id: Date.now(),
          streak: 0,
          bestStreak: 0,
          totalCompletions: 0,
          completedDays: [false, false, false, false, false, false, false],
        }],
      })),

      deleteHabit: (id) => set((s) => ({
        habits: s.habits.filter(h => h.id !== id),
      })),

      toggleHabitDay: (id, dayIndex) => set((s) => ({
        habits: s.habits.map(h => {
          if (h.id !== id) return h
          const completedDays = [...h.completedDays]
          completedDays[dayIndex] = !completedDays[dayIndex]
          const delta = completedDays[dayIndex] ? 1 : -1
          return { ...h, completedDays, totalCompletions: Math.max(0, h.totalCompletions + delta) }
        }),
      })),
    }),
    { name: 'planny-storage' }
  )
)
