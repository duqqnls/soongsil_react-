import "./TodoList.css";
import TodoItem from "./TodoItem";
import { useState } from "react";

const TodoList = ({todo, onUpdate, onDelete}) => {
    const [search, setSearch] = useState("");
    const onChangeSearch = (e) => {
        setSearch(e.target.value);
    };
    const getSearchResult = () => {
        return search === ""
        ? todo
        : todo.filter((it) =>  // 검색어 대소문자 구문 없이 필터
            it.content.toLowerCase().includes(search.toLowerCase())
        );
    };

    return (
        <div className="TodoList">
        <h4> Todo List </h4>
        <input value={search} onChange={onChangeSearch} 
        className="searchbar" placeholder="검색어를 입력하세요. "/>
            <div className="list_wrapper">
                { getSearchResult().map((it) => ( // map 사용 리스트를 렌더링
                    <TodoItem key={it.id} {...it} // key를 id로 설정 
                    onUpdate={onUpdate} onDelete={onDelete} />    
                )) } { /* 각 아이템에 수정, 삭제 함수 연결 (TodoItem에 전달) */ }
            </div>
        </div>        
    );
}
export default TodoList;