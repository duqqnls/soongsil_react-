import { useContext } from "react";
import { UserContext } from "./UserContext";
function GrandChild() {
    // Context 데이터 가져오기
    const {user, setUser} = useContext(UserContext);
    return (
        <div style={{
            border: "1px solid green",
            padding: "20px"
        }}>
            <h4>GrandChild Component</h4>
            <p>현재 사용자 : {user}</p>
            <button onClick={() => setUser("New User")}> 사용자 변경 </button>
        </div>
    );
}
export default GrandChild;
