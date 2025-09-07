import classes from "./PostList.module.css";
import Post from "./Post";
import NewPost from "./NewPost.jsx";
import {useState} from "react";

export default function PostList() {
    const [body, setBody] = useState('');
    function onBodyChange(e) {
        setBody(e.target.value);
    }
  return (
      <>
          <NewPost onBodyChange={onBodyChange} />
          <ul className={classes.posts}>
              <Post titleP="Hello world" bodyP="lorem" />
              <Post titleP="Post 1" bodyP="This is body" />
          </ul>
      </>

  );
}
