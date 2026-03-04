import {
    useSortable
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { motion } from 'framer-motion';
import { type Todo } from '../hooks/useTodos';

export function SortableTodoItem({
    todo,
    onToggle,
    onDelete,
    onEditStart,
    editingId,
    editValue,
    setEditValue,
    onEditSave,
    onEditCancel,
    formatDate
}: {
    todo: Todo;
    onToggle: (id: number) => void;
    onDelete: (id: number) => void;
    onEditStart: (todo: Todo) => void;
    editingId: number | null;
    editValue: string;
    setEditValue: (val: string) => void;
    onEditSave: (id: number) => void;
    onEditCancel: () => void;
    formatDate: (timestamp: number) => string;
}) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging
    } = useSortable({ id: todo.id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        zIndex: isDragging ? 10 : 1,
        opacity: isDragging ? 0.5 : 1,
    };

    const isEditing = editingId === todo.id;

    return (
        <motion.div
            ref={setNodeRef}
            style={style}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -20, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className={`group flex items-center justify-between p-4 rounded-xl border-2 transition-all duration-300 mb-3 ${todo.completed
                ? 'bg-gray-50 border-transparent dark:bg-gray-800/50'
                : 'bg-white border-gray-100 dark:border-gray-700 dark:bg-gray-800 hover:border-blue-100 dark:hover:border-blue-500/50 hover:shadow-md'
                }`}
        >
            <div className="flex items-center gap-4 flex-1">
                {/* 드래그 핸들 */}
                <div
                    {...attributes}
                    {...listeners}
                    className="cursor-grab active:cursor-grabbing text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300 p-1"
                >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8h16M4 16h16" />
                    </svg>
                </div>

                {/* 체크박스 */}
                <button
                    onClick={() => onToggle(todo.id)}
                    disabled={isEditing}
                    className={`relative flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-500/20 disabled:opacity-50 disabled:cursor-not-allowed ${todo.completed
                        ? 'bg-green-500 border-green-500 dark:bg-green-600 dark:border-green-600'
                        : 'border-gray-300 dark:border-gray-600 hover:border-indigo-500 dark:hover:border-indigo-400'
                        }`}
                    aria-label={todo.completed ? "Mark as uncompleted" : "Mark as completed"}
                >
                    {todo.completed && (
                        <motion.svg
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="w-3.5 h-3.5 text-white"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </motion.svg>
                    )}
                </button>

                {/* 텍스트/수정 영역 */}
                {isEditing ? (
                    <div className="flex-1 flex flex-col sm:flex-row gap-2 w-full min-w-0 py-1 pl-1">
                        <input
                            type="text"
                            value={editValue}
                            onChange={(e) => setEditValue(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') onEditSave(todo.id);
                                if (e.key === 'Escape') onEditCancel();
                            }}
                            autoFocus
                            className="flex-1 w-full min-w-0 px-3 py-1.5 text-sm bg-gray-50 dark:bg-gray-900 border-2 border-indigo-200 dark:border-indigo-500/50 rounded-md focus:outline-none focus:border-indigo-500 dark:focus:border-indigo-400 dark:text-white transition-colors"
                        />
                        <div className="flex gap-2 justify-end sm:justify-start flex-shrink-0">
                            <button
                                onClick={() => onEditSave(todo.id)}
                                className="text-green-600 dark:text-green-400 hover:bg-green-50 dark:hover:bg-green-900/30 px-3 py-1.5 rounded-md text-sm font-semibold transition-colors"
                            >
                                Save
                            </button>
                            <button
                                onClick={onEditCancel}
                                className="text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 px-3 py-1.5 rounded-md text-sm font-semibold transition-colors"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                ) : (
                    <div
                        className="flex-1 w-0 cursor-pointer group/text pl-1"
                        onDoubleClick={() => onEditStart(todo)}
                    >
                        <div className="overflow-x-auto w-full max-w-full flex flex-col items-start hide-scrollbar pb-1">
                            <span
                                className={`text-[1.05rem] font-medium transition-all duration-300 block text-left whitespace-nowrap ${todo.completed
                                    ? 'text-gray-400 dark:text-gray-500 line-through decoration-2 decoration-gray-300 dark:decoration-gray-600'
                                    : 'text-gray-700 dark:text-gray-200 group-hover/text:text-indigo-600 dark:group-hover/text:text-indigo-400'
                                    }`}
                            >
                                {todo.text}
                            </span>
                            <span className={`text-xs mt-0.5 whitespace-nowrap text-left block ${todo.completed ? 'text-gray-400/80 dark:text-gray-600' : 'text-gray-500 dark:text-gray-400'}`}>
                                {formatDate(todo.createdAt)}
                            </span>
                        </div>
                    </div>
                )}
            </div>

            {/* 기능 버튼 공간 */}
            {!isEditing && (
                <div className="flex items-center gap-1 opacity-100 md:opacity-0 md:group-hover:opacity-100 focus-within:opacity-100 transition-all flex-shrink-0">
                    <button
                        onClick={() => onEditStart(todo)}
                        className="text-gray-300 dark:text-gray-600 hover:text-indigo-500 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 p-2 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                        title="Edit Task"
                        aria-label="Edit Task"
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                    </button>
                    <button
                        onClick={() => onDelete(todo.id)}
                        className="text-gray-300 dark:text-gray-600 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-red-500/20"
                        title="Delete Task"
                        aria-label="Delete Task"
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                    </button>
                </div>
            )}
        </motion.div>
    );
}
