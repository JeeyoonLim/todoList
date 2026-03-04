import { useState, useEffect } from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
  type DragStartEvent,
  type DragEndEvent
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy
} from '@dnd-kit/sortable';
import { motion, AnimatePresence } from 'framer-motion';
import { useTodos } from './hooks/useTodos';
import { useFilter } from './hooks/useFilter';
import { SortableTodoItem } from './components/SortableTodoItem';
import './App.css';



function App() {
  const {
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
  } = useTodos();

  const {
    searchQuery,
    setSearchQuery,
    filteredTodos,
  } = useFilter(todos);

  const [inputValue, setInputValue] = useState('');

  // 다크모드 상태 및 적용
  const [isDark, setIsDark] = useState(() => {
    return document.documentElement.classList.contains('dark') ||
      window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  // 로컬 스토리지에 자동 저장
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  // DND 센서 설정
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const onDragStart = (event: DragStartEvent) => {
    handleDragStart(event);
  };

  const onDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      handleDragEnd(active.id, over.id);
    } else {
      handleDragCancel();
    }
  };

  const onDragCancel = () => {
    handleDragCancel();
  };

  const handleAddTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    addTodo(inputValue);
    setInputValue('');
  };

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    const dd = String(date.getDate()).padStart(2, '0');
    const hh = String(date.getHours()).padStart(2, '0');
    const min = String(date.getMinutes()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd} ${hh}:${min}`;
  };

  const remainingCount = todos.filter(t => !t.completed).length;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300 flex items-center justify-center p-4 font-sans">
      <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-2xl shadow-2xl dark:shadow-gray-900/50 overflow-hidden border border-gray-100 dark:border-gray-700 transition-colors duration-300">

        {/* 헤더 영역 */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 dark:from-indigo-900 dark:to-purple-900 p-8 text-white relative overflow-hidden transition-colors duration-300">
          <div className="relative z-10 flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight mb-2">My Tasks</h1>
              <p className="text-blue-100/80 dark:text-indigo-200/80 text-sm font-medium">
                You have {remainingCount} tasks remaining
              </p>
            </div>

            {/* 다크모드 토글 버튼 */}
            <button
              onClick={() => setIsDark(!isDark)}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white"
              aria-label="Toggle Dark Mode"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={isDark ? 'dark' : 'light'}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {isDark ? (
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      {/* Sun Icon */}
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                  ) : (
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      {/* Moon Icon */}
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                    </svg>
                  )}
                </motion.div>
              </AnimatePresence>
            </button>
          </div>
          <div className="absolute -top-12 -right-12 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
          <div className="absolute bottom-0 right-10 w-24 h-24 bg-indigo-400/20 rounded-full blur-xl"></div>
        </div>

        <div className="p-6">
          {/* 입력 폼 영역 */}
          <form onSubmit={handleAddTodo} className="mb-8 relative group">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="What needs to be done?"
              className="w-full pl-5 pr-20 py-4 bg-gray-50 dark:bg-gray-900 border-2 border-gray-100 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-500/10 dark:focus:ring-indigo-500/20 focus:border-blue-500 dark:focus:border-indigo-500 dark:text-white transition-all text-gray-700 placeholder-gray-400 dark:placeholder-gray-500 font-medium"
            />
            <button
              type="submit"
              disabled={!inputValue.trim()}
              className="absolute right-2 top-2 bottom-2 bg-indigo-600 dark:bg-indigo-500 hover:bg-indigo-700 dark:hover:bg-indigo-600 disabled:bg-gray-300 dark:disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed text-white px-5 rounded-lg font-semibold transition-all shadow-sm active:scale-95"
            >
              Add
            </button>
          </form>

          {/* 필터/검색 영역 */}
          <div className="mb-4">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tasks..."
              className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-gray-700 dark:text-gray-200 placeholder-gray-400"
            />
          </div>

          {/* 할 일 목록 영역 */}
          <div>
            {filteredTodos.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-10 px-4"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-50 dark:bg-gray-800 mb-4 text-blue-500 dark:text-indigo-400">
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="text-gray-500 dark:text-gray-400 font-medium">No tasks yet</p>
                <p className="text-gray-400 dark:text-gray-500 text-sm mt-1">Add a task to get started!</p>
              </motion.div>
            ) : (
              <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragStart={onDragStart}
                onDragEnd={onDragEnd}
                onDragCancel={onDragCancel}
              >
                <SortableContext
                  items={filteredTodos.map(t => t.id)}
                  strategy={verticalListSortingStrategy}
                >
                  <AnimatePresence mode="popLayout">
                    {filteredTodos.map((todo) => (
                      <SortableTodoItem
                        key={todo.id}
                        todo={todo}
                        onToggle={toggleComplete}
                        onDelete={deleteTodo}
                        onEditStart={startEdit}
                        editingId={editingId}
                        editValue={editValue}
                        setEditValue={setEditValue}
                        onEditSave={saveEdit}
                        onEditCancel={cancelEdit}
                        formatDate={formatDate}
                      />
                    ))}
                  </AnimatePresence>
                </SortableContext>

                {/* 드래그 중인 아이템의 시각적 복제본을 화면에 띄워주는 오버레이 */}
                <DragOverlay>
                  {activeId ? (
                    (() => {
                      const activeTodo = todos.find(t => t.id === activeId);
                      if (!activeTodo) return null;
                      return (
                        <div className="opacity-80 scale-105 shadow-2xl rotate-2">
                          <SortableTodoItem
                            todo={activeTodo}
                            onToggle={() => { }}
                            onDelete={() => { }}
                            onEditStart={() => { }}
                            editingId={null}
                            editValue={''}
                            setEditValue={() => { }}
                            onEditSave={() => { }}
                            onEditCancel={() => { }}
                            formatDate={formatDate}
                          />
                        </div>
                      );
                    })()
                  ) : null}
                </DragOverlay>
              </DndContext>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
