import { useReducer } from "react";

// 상태(state)값 객체로 정의 (initialState)
const initialState = { count: 0 };

function reducer(state, action) {
    switch (action.type) {
        case "INCREASE":
            return { count : state.count + 1};
        case "DECREASE":
            return {count : state.count - 1};
        case "RESET":
            return initialState;
        default:
            return state;
    }
}

function TestComp2() {
    const [state, dispatch] = useReducer(reducer, initialState);
    return (
        <div>
            <h4>테스트 컴포넌트</h4>
            <h3>{state.count}</h3>
            <div>
                <button onClick={() => 
                    dispatch({type: "INCREASE"})}> + </button>
                <button onClick={() => 
                    dispatch({type: "DECREASE"})}> - </button>
                <button onClick={() => 
                    dispatch({type: "RESET"})}> 0 초기화 </button>
            </div>
        </div>
    );
}
export default TestComp2;