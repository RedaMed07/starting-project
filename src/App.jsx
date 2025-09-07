import Post from "./components/Post";
import PostList from './components/PostList';
// root component
// if u have multiple components or reusing components
// they should be wrraped in other component
function App() {
  return (
    <main>
     <PostList/>
    </main>
  );
}

export default App;
