'use client';
import { useStore } from '@nanostores/react';
import { $tasks, addTask, toggleTask, deleteTask } from '@/lib/todoStore';
import { useState } from 'react';

export const TodoList = () => {
  const tasks = useStore($tasks); 
  const [newTaskText, setNewTaskText] = useState('');

  const handleAddTask = () => {
    addTask(newTaskText);
    setNewTaskText('');
  };

  return (
    <div className="max-w-md mx-auto mt-8 p-6 bg-white shadow-lg rounded-lg">
      <h1 className="text-2xl font-bold mb-4 text-gray-800">Список задач</h1>
      <div className="flex mb-4">
        <input
          type="text"
          value={newTaskText}
          onChange={(e) => setNewTaskText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAddTask()}
          placeholder="Добавьте новую задачу..."
          className="flex-1 px-3 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
        />
        <button
          onClick={handleAddTask}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-r-md"
        >
          Добавить
        </button>
      </div>
      <ul>
        {tasks.map((task) => (
          <li key={task.id} className="flex items-center justify-between py-2 border-b">
            <div className="flex items-center">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task.id)}
                className="mr-2"
              />
              <span className={task.completed ? 'line-through text-green-800' : 'text-purple-800'}>
                {task.text}
              </span>
            </div>
            <button
              onClick={() => deleteTask(task.id)}
              className="text-red-500 hover:text-red-700"
            >
              Удалить
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};