import { React } from "../../../utilities";
import styles from "./headerStyles.module.scss";
import HeaderPhoto from "./HeaderPhoto";
import HeaderTitle from "./HeaderTitle";
import HeaderContact from "./HeaderContact";

const Header = () => {
  return (
    <div
      className={[
        `${styles.headerContainer} row d-flex justify-space-evenly align-center wrap`
      ]}
    >
      <HeaderTitle />
      <HeaderPhoto />
      <HeaderContact />
    </div>
  );
};

export default Header;
