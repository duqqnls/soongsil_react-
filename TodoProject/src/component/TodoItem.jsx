import "./TodoItem.css";
const TodoItem= ({id, content, isDone, createdDate, onUpdate, onDelete }) => {
    const onChangeCheckbox = () => { onUpdate(id); }; {/* 수정 함수 호출 */}
    const onClickDelete = () => { onDelete(id); };    {/* 삭제 함수 호출 */}
    return (
        <div className="TodoItem">
            <div className="checkbox_col">
                <input onChange={onChangeCheckbox} checked={isDone} type="checkbox" />
            </div>
            <div className = {`title_col ${isDone ? "done" : ""}`}>
                {content}
            </div>
            <div className="date_col">{new Date(createdDate).toLocaleDateString()}
            </div>
            <div className="btn_col">
                <button onClick={onClickDelete}>삭제</button>
            </div>
        </div>
    );
};
export default TodoItem;