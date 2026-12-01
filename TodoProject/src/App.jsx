import './App.css'
import Header from './component/Header';
import TodoEditor from './component/TodoEditor';
import TodoList from './component/TodoList';
import {useState, useRef} from 'react';

// 목(Mock) 데이터 : 모조품 데이터, 즉 기능을 완벽하게 구현하지 않은 상태서 테스트 목적으로 사용하는 데이터
// 목 데이터 삽입

const mockTodo = []

function App() {
  const [todo, setTodo] = useState(mockTodo);
  const idRef = useRef(3); {/* 목데이터 3개(0,1,2) 이후부터 카운트 */}
  const onCreate = (content) => {
    const newItem = {
      id: idRef.current,
      content,
      isDone: false,
      createdDate: new Date().getTime(),
    };
      setTodo([newItem, ...todo]);
      idRef.current += 1;
    };
  
  const onUpdate = (targetId) => {
    setTodo ( todo.map((it) => it.id === targetId ? {
      ...it, isDone: !it.isDone }
      : it)
    );
  };
  
  const onDelete = (targetId) => { 
    setTodo(todo.filter((it) => it.id !== targetId));
  };

    
  return (
    <div className='App'>
      <Header />
      <TodoEditor onCreate={onCreate} />
      <TodoList todo={todo} onUpdate={onUpdate} onDelete={onDelete} />
    </div>
  );
}
export default App;
