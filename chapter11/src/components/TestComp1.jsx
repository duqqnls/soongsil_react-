import { useReducer } from "react";

{/* reducer 컴포넌트 밖에서 생성 */}
function reducer (state, action) {
    switch (action.type) {
        case 'INCREASE':
            return state + action.data;
        case 'DECREASE':
            return state - action.data;    
    };
}

function TestComp1() {
    const [count, dispatch] = useReducer(reducer, 0);
    return (
        <div>
            <h4>테스트 컴포넌트</h4>
            <div> <bold>{count}</bold> </div>
            <div>
                <button onClick={() => 
                    dispatch( {type: "INCREASE", data: 1 } )}> + </button>
                <button onClick={() => 
                    dispatch( {type: "DECREASE", data: 1 } )}> - </button>    
            </div>    
        </div>
    );
}
export default TestComp1;