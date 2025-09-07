import classes from "./Post.module.css";

const names = ["ahmad", "salim"];
export default function Post({ titleP, bodyP }) {
  // Here we make a function that have a chance to get 50/50 one of the names
  const chosenName = Math.random() > 0.5 ? names[0] : names[1];

  return (
    <div className={classes.post}>
      <h2 className={classes.author}>{titleP}</h2>
      <p className={classes.text}>{bodyP}</p>
      <small className={classes.text}>
        The Chosen name is: <mark>{chosenName}</mark>
      </small>
    </div>
  );
}
