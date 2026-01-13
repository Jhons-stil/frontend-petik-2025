import "./App.css";
import post from "./post.json";

import Article from "./component/Article/Article";
import Counter from "./component/Counter/Counter";
import Lifecycle from "./Lifecycle";



function App() {
  return (
    <>
      <Article post={post} />
      <h3>Top Author</h3>
      <ol>
        {post.map((post, index) => {
          return <li key={index}>{post.author}</li>;
        })}
      </ol>
      <button onClick={() => alert("Hello World")}>Click Me!</button>
     <Counter/>
     <Lifecycle />
    </>
  );
}

export default App;
