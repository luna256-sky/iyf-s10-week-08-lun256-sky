// Parent component
function App() {
    return (
        <div>
            <Greeting name="Alice" />
            <Greeting name="Bob" />
            <Greeting name="Charlie" />
        </div>
    );
}

// Child component
function Greeting({ name }) {
    return <h2>Hello, {name}!</h2>;
}

// Alternative: props object
function Greeting(props) {
    return <h2>Hello, {props.name}!</h2>;
}

export default Greeting;