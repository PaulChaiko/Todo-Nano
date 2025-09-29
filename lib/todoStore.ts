import { atom } from 'nanostores';

export interface Task {
  id: number;
  text: string;
  completed: boolean;
}

export const $tasks = atom<Task[]>([]);

export function addTask(text: string) {
  if (text.trim() === '') return;
  const newTask: Task = { id: Date.now(), text, completed: false };
  $tasks.set([...$tasks.get(), newTask]);
}

export function toggleTask(id: number) {
  const tasks = $tasks.get();
  $tasks.set(
    tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    )
  );
}

export function deleteTask(id: number) {
  const tasks = $tasks.get();
  $tasks.set(tasks.filter(task => task.id !== id));
}