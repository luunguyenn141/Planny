export type Category = 'work' | 'study' | 'health' | 'personal' | 'other'
export type Priority = 'high' | 'medium' | 'low'
export type TaskStatus = 'todo' | 'in-progress' | 'completed'
export type Recurrence = 'none' | 'everyday' | 'weekdays' | 'weekly' | 'monthly' | 'yearly'

export interface Task {
  id: number
  title: string
  category: Category
  priority: Priority
  startHour: number
  duration: number
  day: number
  status: TaskStatus
  recurrence?: Recurrence
}

export interface Habit {
  id: number
  name: string
  icon: string
  category: Category
  streak: number
  target: number
  completedDays: boolean[]
  bestStreak: number
  totalCompletions: number
}

export interface CategoryConfig {
  color: string
  bg: string
  label: string
}

export type View = 'dashboard' | 'calendar' | 'tasks' | 'habits' | 'analytics'
