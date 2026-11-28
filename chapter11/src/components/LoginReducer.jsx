import { useReducer } from "react";

const initialState = {isLogin: false, user:null, }; // 로그인 정보, 사용자 정보

function reducer(state, action) {
    switch (action.type) {
        case "LOG":
            return {
                isLogin: true,
                user: action.payload,
            };
        case "LOGOUT":
            return {
                inLogin: false,
                user: null
            };
        default :
            return state;
    }
}

function LoginReducer() {
    const [state, dispatch] = useReducer(reducer, initialState);
    const handlerLogin = () => { {/* dispatch () 호출 */}
        dispatch({
            type: "LOG",
            payload: {name : "송여빈", age : 26},
        }); {/* dispatch()는 액션 객체 (type, payload)를 reducer에 전달, reducer() 호출 */}
    };
    return (
        <div>
            <h4>Login 상태 관리</h4>
            {state.isLogin ? (
                <>
                    <p>{state.user.name}님 환영합니다.</p>
                    <button onClick={() =>
                        dispatch({ type:"LOGOUT" })}> 로그아웃 </button>
                </>
            ):(<button onClick={handlerLogin}>로그인</button>)}
        </div>
    );
}

export default LoginReducer;