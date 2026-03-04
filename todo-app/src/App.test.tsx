import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from './App';

// Vitest 환경에서 localStorage 모킹
const localStorageMock = (function () {
    let store: Record<string, string> = {};
    return {
        getItem(key: string) {
            return store[key] || null;
        },
        setItem(key: string, value: string) {
            store[key] = value.toString();
        },
        removeItem(key: string) {
            delete store[key];
        },
        clear() {
            store = {};
        }
    };
})();

Object.defineProperty(window, 'localStorage', {
    value: localStorageMock
});

Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: (query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: () => { }, // Deprecated
        removeListener: () => { }, // Deprecated
        addEventListener: () => { },
        removeEventListener: () => { },
        dispatchEvent: () => false,
    }),
});

describe('Todo App', () => {
    it('기본 헤더와 입력 폼이 렌더링되어야 한다', () => {
        // App 컴포넌트 렌더링
        render(<App />);

        // 헤더 및 입력창 존재 확인
        expect(screen.getByText('My Tasks')).toBeInTheDocument();
        expect(screen.getByPlaceholderText('What needs to be done?')).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /add/i })).toBeInTheDocument();
    });

    it('새로운 할 일을 추가하고 삭제할 수 있어야 한다', async () => {
        render(<App />);

        const input = screen.getByPlaceholderText('What needs to be done?');
        const addButton = screen.getByRole('button', { name: /add/i });

        fireEvent.change(input, { target: { value: '새로운 할 일 테스트' } });
        fireEvent.click(addButton);

        // 새 할 일이 리스트에 렌더링되었는지 확인
        const newTask = screen.getByText('새로운 할 일 테스트');
        expect(newTask).toBeInTheDocument();

        // 입력 필드 초기화 확인
        expect(input).toHaveValue('');

        // 삭제 버튼 동작 확인
        const deleteButton = screen.getByRole('button', { name: /delete task/i });
        fireEvent.click(deleteButton);

        // 목록에서 제가되었는지 확인
        await waitFor(() => {
            expect(screen.queryByText('새로운 할 일 테스트')).not.toBeInTheDocument();
        });
    });

    it('할 일 추가 시 입력값이 공백이면 추가되지 않아야 한다', () => {
        render(<App />);
        const addButton = screen.getByRole('button', { name: /add/i });

        // 초기에 빈 상태에선 No tasks yet 메시지 출력
        expect(screen.getByText('No tasks yet')).toBeInTheDocument();

        // 버튼이 disabled 상태인지 확인
        expect(addButton).toBeDisabled();
    });
});
