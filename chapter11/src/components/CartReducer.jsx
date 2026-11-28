import React, { useReducer } from "react";
const initialState = [
    {id: 1, name:"노트북", quantity: 1 },
    {id: 2, name:"마우스", quantity: 1 }, ];
function reducer(state, action) {
    switch (action.type) {
        case "INCREASE":
            return state.map((item) =>
                item.id === action.payload ? {...item, quantity: item.quantity + 1} : item );
        case "DECREASE":
            return state.map((item) => item.id === action.payload && item.quantity > 1
        ? {...item, quantity: item.quantity -1 } : item );
        case "REMOVE":
            return state.filter((item) => item.id !== action.payload);
        default:
            return state;
    }
}

function CartReducer() {
    const [cart, dispatch] = useReducer(reducer, initialState);
    return (
        <div>
            <h2>장바구니</h2>
            {cart.map((item) => (
                <div key={item.id}>
                    <span> {item.name} ({item.quantity}) </span>
                    <button onClick={() => 
                        dispatch({type:"INCREASE", payload: item.id})}> + </button>
                    <button onClick={() => 
                        dispatch({type:"DECREASE", payload: item.id})}> - </button>
                    <button onClick={() => 
                        dispatch({type:"REMOVE", payload: item.id})}> 삭제 </button>
                </div>
            ))}
        </div>
    );
}
export default CartReducer;