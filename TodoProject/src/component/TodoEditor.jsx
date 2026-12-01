import "./TodoEditor.css";
import { useState, useRef } from "react";

const TodoEditor = ({onCreate}) => {
    const [content, setContent] = useState("");
    const inputRef = useRef();
    const onChangeContent = (e) => {
        setContent(e.target.value);
    };
    const [error, setError] = useState("");

    const onSubmit = () => {
        if (!content.trim()) {    { /* 빈 입력 방지 */ }
            setError("할 일을 입력해주세요!");
            inputRef.current.focus();   { /* 포커스 이동 */ }
            return;
        }
        setError("");
        onCreate(content);              { /* 아이템 추가*/ }
        setContent("");                 { /* 입력 폼 초기화 */ }
    };

    const onKeyDown = (e) => {
        if (e.key === "Enter") {
            onSubmit();
        }
    };

    return (
        <div className="TodoEditor">
            <h4>새로운 Todo 작성하기</h4>
            <div className="editor_wrapper">
                <input ref={inputRef} 
                    value={content} 
                    onChange={onChangeContent}
                    onKeyDown={onKeyDown}        // 키 이벤트
                    placeholder="새로운 Todo..." />
                { /* submit 이벤트 */ }
                <button onClick={onSubmit}>추가</button>
            </div>
            {error && <p className="error_message">{error}</p>}
        </div>
    );
};

export default TodoEditor;