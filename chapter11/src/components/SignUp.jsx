import { useReducer } from "react";
import InputField from "./InputField.jsx";
// 1. 초기 상태
const initialState = {name: "", email: "", age: "",};
// 2. 상태 변경 함수
function reducer(state,action) {
    return {
        ...state,
        [action.type]: action.value, 
    };
}

function SignUp() {
    //3. useReducer
    const [state, dispatch] = useReducer(reducer, initialState );
    return (
        <div>
            <h2>회원가입</h2>
            {/* 이름 */}
            <InputField type="text" placeholder="이름" value={state.name}
            onChange={(e) => 
                dispatch({type: "name", value: e.target.value, })} />
                <br /><br />
            {/* 이메일 */}
            <InputField type="email" placeholder="이메일" value={state.email}
            onChange={(e) => 
                dispatch({type: "email", value: e.target.value, })} />
                <br /><br />
            {/* 나이 */}
            <InputField type="number" placeholder="나이" value={state.age}
            onChange={(e) => 
                dispatch({type: "age", value: e.target.value, })} />
            {/* <hr /> */}
            <h3>입력 결과</h3>
            <p>이름 : {state.name}</p>
            <p>이메일 : {state.email}</p>
            <p>나이 : {state.age}</p>
            <button onClick={() =>
                dispatch({ type : "name", value: "",})}>이름 초기화</button>
        </div>
    );
}
export default SignUp;