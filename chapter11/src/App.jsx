import './App.css'
import SignUp from './components/SignUp';
import TestComp1 from './components/TestComp1';
import TestComp2 from './components/testComp2';
import LoginReducer from './components/LoginReducer';
import CartReducer from './components/CartReducer';
import { useState } from 'react';
import { UserContext } from './components/UserContext';
import Parent from './components/Parent';

function App() {
  const [user, setUser] = useState("React User");
  return (
    <div>
      <h1>회원가입 실습</h1>
      <SignUp />
      <hr />
      <h1>TestComp 컴포넌트 useReducer 로 수정</h1>
      <TestComp1 />
      <hr />
      <h1>count 상태 변수를 initialState 객체로 활용 - const initialSate = count:0</h1>
      <TestComp2 />
      <hr />
      <h1>로그인 상태 관리 </h1>
      <LoginReducer />
      <hr />
      <h1>useReducer 실습 - CartReducer 장바구니 </h1>
      <CartReducer />
      <hr />
      <UserContext.Provider value={{ user, setUser }}>
        <div style={{ padding : "40px"}}>
          <h1>useContext 실습</h1>
          <Parent />    
        </div>
      </UserContext.Provider>
    </div>
  );
}

export default App;
