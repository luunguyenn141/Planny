import type { CategoryConfig, Task, Habit, Category, TaskStatus } from '../types'

export const TODAY_INDEX = 1

export const STATUS_LABELS: Record<TaskStatus, string> = {
  'in-progress': 'In Progress',
  'todo': 'To Do',
  'completed': 'Completed',
}

export const CATEGORIES: Record<Category, CategoryConfig> = {
  work:     { color: '#3B82F6', bg: '#3B82F620', label: 'Work' },
  study:    { color: '#8B5CF6', bg: '#8B5CF620', label: 'Study' },
  health:   { color: '#10B981', bg: '#10B98120', label: 'Health' },
  personal: { color: '#F59E0B', bg: '#F59E0B20', label: 'Personal' },
  other:    { color: '#6B7280', bg: '#6B728020', label: 'Other' },
}

export const HOURS = Array.from({ length: 16 }, (_, i) => i + 6)
export const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
export const FULL_DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
export const DATES = [20, 21, 22, 23, 24, 25, 26]

export const SAMPLE_TASKS: Task[] = [
  { id: 1,  title: 'Team Standup',        category: 'work',     priority: 'high',   startHour: 9,  duration: 1,   day: 1, status: 'completed' },
  { id: 2,  title: 'Deep Work: API Design',category: 'work',    priority: 'high',   startHour: 10, duration: 2,   day: 1, status: 'in-progress' },
  { id: 3,  title: 'Gym Session',          category: 'health',  priority: 'medium', startHour: 7,  duration: 1,   day: 1, status: 'completed' },
  { id: 4,  title: 'Read Chapter 5',       category: 'study',   priority: 'low',    startHour: 20, duration: 1,   day: 1, status: 'todo' },
  { id: 5,  title: 'Lunch Break',          category: 'personal',priority: 'medium', startHour: 12, duration: 1,   day: 1, status: 'todo' },
  { id: 6,  title: 'Client Meeting',       category: 'work',    priority: 'high',   startHour: 14, duration: 1.5, day: 2, status: 'todo' },
  { id: 7,  title: 'Morning Run',          category: 'health',  priority: 'medium', startHour: 6,  duration: 1,   day: 2, status: 'todo' },
  { id: 8,  title: 'Code Review',          category: 'work',    priority: 'medium', startHour: 10, duration: 1.5, day: 2, status: 'todo' },
  { id: 9,  title: 'Yoga',                 category: 'health',  priority: 'low',    startHour: 18, duration: 1,   day: 3, status: 'todo' },
  { id: 10, title: 'Sprint Planning',      category: 'work',    priority: 'high',   startHour: 9,  duration: 1.5, day: 3, status: 'todo' },
  { id: 11, title: 'Write Blog Post',      category: 'personal',priority: 'low',    startHour: 15, duration: 2,   day: 3, status: 'todo' },
  { id: 12, title: 'Database Lecture',     category: 'study',   priority: 'high',   startHour: 11, duration: 1.5, day: 4, status: 'todo' },
  { id: 13, title: 'Team Standup',         category: 'work',    priority: 'high',   startHour: 9,  duration: 1,   day: 4, status: 'todo' },
  { id: 14, title: 'Dentist',              category: 'personal',priority: 'high',   startHour: 16, duration: 1,   day: 5, status: 'todo' },
  { id: 15, title: 'Gym Session',          category: 'health',  priority: 'medium', startHour: 7,  duration: 1,   day: 5, status: 'todo' },
]

export const HABITS_DATA: Habit[] = [
  { id: 1, name: 'Morning Exercise',           icon: '🏃', category: 'health',   streak: 12, target: 30, completedDays: [true,true,true,false,true,false,false],  bestStreak: 18, totalCompletions: 84 },
  { id: 2, name: 'Read 30 Minutes',            icon: '📖', category: 'study',    streak: 7,  target: 30, completedDays: [true,true,true,true,true,true,true],      bestStreak: 14, totalCompletions: 62 },
  { id: 3, name: 'Drink 8 Glasses Water',      icon: '💧', category: 'health',   streak: 4,  target: 30, completedDays: [true,true,false,true,true,false,false],   bestStreak: 9,  totalCompletions: 45 },
  { id: 4, name: 'Meditate 10 Min',            icon: '🧘', category: 'personal', streak: 0,  target: 30, completedDays: [false,true,false,false,true,false,false], bestStreak: 5,  totalCompletions: 23 },
  { id: 5, name: 'No Social Media Before Noon',icon: '📵', category: 'personal', streak: 3,  target: 21, completedDays: [true,true,true,false,false,false,false],  bestStreak: 7,  totalCompletions: 31 },
  { id: 6, name: 'Journal Before Bed',         icon: '📝', category: 'personal', streak: 9,  target: 30, completedDays: [true,true,true,true,true,true,true],      bestStreak: 12, totalCompletions: 55 },
]

export const WEEKLY_HOURS = [
  { day: 'Mon', work: 5.5, study: 1,   health: 1,   personal: 1.5 },
  { day: 'Tue', work: 4,   study: 0,   health: 1,   personal: 0 },
  { day: 'Wed', work: 3.5, study: 0,   health: 1,   personal: 2 },
  { day: 'Thu', work: 3,   study: 1.5, health: 0,   personal: 0 },
  { day: 'Fri', work: 2,   study: 0,   health: 1,   personal: 1 },
  { day: 'Sat', work: 0,   study: 2,   health: 1.5, personal: 3 },
  { day: 'Sun', work: 0,   study: 1,   health: 1,   personal: 2 },
]
