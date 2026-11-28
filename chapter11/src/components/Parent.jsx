import Child from "./Child";

function Parent() {
    return (
        <div style={{
            border: "1px solid black",
            padding: "20px"
        }}>
            <h2>Parent Component</h2>
            <Child />
        </div>
    );
}
export default Parent;