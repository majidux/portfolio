import { React } from "../../../utilities";
import styles from "./buttonStyles.module.scss";

export default props => {
  const { className, type, title, onClick } = props;
  return (
    <div {...{ onClick, className }}>
      <span className={[`${styles.buttonParent} darkBlue-semiBold-tiny`]}>
        {title}
      </span>
    </div>
  );
};
