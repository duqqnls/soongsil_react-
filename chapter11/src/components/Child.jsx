import GrandChild from "./GrandChild";

function Child() {
    return (
        <div style={{
            border: "1px solid blue",
            padding: "20px"
        }}>
            <h3>Child Component</h3>
            <GrandChild />
        </div>
    );
}
export default Child;