import styles from "./SearchBox.module.css";

function SearchBox({ onSearchTermChange }) {
  return (
    <div className={styles.container}>
      Find contacts by name:
      <br />
      <input type="text" onChange={(e) => onSearchTermChange(e.target.value)} />
    </div>
  );
}

export default SearchBox;
