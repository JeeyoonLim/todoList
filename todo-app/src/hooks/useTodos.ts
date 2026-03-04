import { useState, useEffect } from 'react';
import { arrayMove } from '@dnd-kit/sortable';

export interface Todo {
    id: number;
    text: string;
    completed: boolean;
    createdAt: number;
}

export function useTodos() {
    const [todos, setTodos] = useState<Todo[]>(() => {
        const saved = localStorage.getItem('todos');
        if (saved) {
            try {
                return JSON.parse(saved);
            } catch (e) {
                return [];
            }
        }
        return [];
    });

    const [editingId, setEditingId] = useState<number | null>(null);
    const [editValue, setEditValue] = useState('');
    const [activeId, setActiveId] = useState<number | null>(null);

    // 로컬 스토리지에 자동 저장
    useEffect(() => {
        localStorage.setItem('todos', JSON.stringify(todos));
    }, [todos]);

    const handleDragStart = (event: { active: { id: string | number } }) => {
        setActiveId(event.active.id as number);
    };

    const handleDragEnd = (activeIdParam: number | string, overId: number | string) => {
        setActiveId(null);
        setTodos((items) => {
            const oldIndex = items.findIndex((item) => item.id === activeIdParam);
            const newIndex = items.findIndex((item) => item.id === overId);
            return arrayMove(items, oldIndex, newIndex);
        });
    };

    const handleDragCancel = () => {
        setActiveId(null);
    };

    const addTodo = (text: string) => {
        if (!text.trim()) return;
        const newTodo: Todo = {
            id: Date.now(),
            text: text.trim(),
            completed: false,
            createdAt: Date.now(),
        };
        setTodos([newTodo, ...todos]);
    };

    const toggleComplete = (id: number) => {
        setTodos(todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
    };

    const deleteTodo = (id: number) => {
        setTodos(todos.filter((t) => t.id !== id));
    };

    const startEdit = (todo: Todo) => {
        setEditingId(todo.id);
        setEditValue(todo.text);
    };

    const saveEdit = (id: number) => {
        if (!editValue.trim()) return;
        setTodos(todos.map((t) => (t.id === id ? { ...t, text: editValue.trim() } : t)));
        setEditingId(null);
    };

    const cancelEdit = () => {
        setEditingId(null);
        setEditValue('');
    };

    return {
        todos,
        editingId,
        editValue,
        setEditValue,
        activeId,
        handleDragStart,
        handleDragEnd,
        handleDragCancel,
        addTodo,
        toggleComplete,
        deleteTodo,
        startEdit,
        saveEdit,
        cancelEdit,
    };
}
