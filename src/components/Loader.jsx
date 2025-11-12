import { ClipLoader } from "react-spinners";

import styles from "./Loader.module.css"

function Loader() {
  return (
    <div className={styles.loader}>
      <ClipLoader
        color="#ff9700"
        size={80}
        width="100px"
        height="100px"
        strokeWidth="3"
      />
    </div>
  );
}

export default Loader;
