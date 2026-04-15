'use client';

import { Todo } from '@/app/page';
import TodoItem from '@/components/TodoItem';

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, newText: string) => void;
}

export default function TodoList({ todos, onToggle, onDelete, onEdit }: TodoListProps) {
  if (todos.length === 0) {
    return (
      <div className="py-16 text-center">
        <div className="text-5xl mb-4">🎉</div>
        <p className="text-gray-400 text-sm font-medium">Nothing here yet!</p>
        <p className="text-gray-300 text-xs mt-1">Add a task above to get started</p>
      </div>
    );
  }

  return (
    <ul>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
}
