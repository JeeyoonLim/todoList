import { useState, useMemo } from 'react';
import type { Todo } from './useTodos';

type Category = 'All' | 'Work' | 'Personal';
type Priority = 'All' | 'High' | 'Medium' | 'Low';

export function useFilter(todos: Todo[]) {
    const [searchQuery, setSearchQuery] = useState('');
    const [category, setCategory] = useState<Category>('All');
    const [priority, setPriority] = useState<Priority>('All');
    // 마감일 필드는 Todo 타입 확장이 필요하지만, UI에서 아직 입력받지 않으므로 상태만 준비
    const [deadlineFilter, setDeadlineFilter] = useState<'All' | 'Today' | 'Upcoming'>('All');

    const filteredTodos = useMemo(() => {
        return todos.filter((todo) => {
            // 1. 검색어 필터
            const matchesSearch = todo.text.toLowerCase().includes(searchQuery.toLowerCase());

            // 2. 카테고리 필터 (임시 로직 - Todo에 속성이 없다면 텍스트 기반이거나 확장 필요)
            // 현재는 Todo 인터페이스 유지로 All 통과
            const matchesCategory = category === 'All';

            // 3. 우선순위 필터 (임시 로직)
            const matchesPriority = priority === 'All';

            // 4. 마감일 필터 (임시 로직)
            const matchesDeadline = deadlineFilter === 'All';

            return matchesSearch && matchesCategory && matchesPriority && matchesDeadline;
        });
    }, [todos, searchQuery, category, priority, deadlineFilter]);

    return {
        searchQuery,
        setSearchQuery,
        category,
        setCategory,
        priority,
        setPriority,
        deadlineFilter,
        setDeadlineFilter,
        filteredTodos,
    };
}
