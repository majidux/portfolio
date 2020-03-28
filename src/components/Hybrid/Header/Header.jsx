import { React } from "../../../utilities";
import "./headerStyles.scss";
import HeaderPhoto from "./HeaderPhoto";
import HeaderTitle from "./HeaderTitle";
import HeaderContact from "./HeaderContact";

const Header = () => {
  return (
    <div className="headerContainer row d-flex justify-space-evenly align-center wrap">
      <HeaderTitle />
      <HeaderPhoto />
      <HeaderContact />
    </div>
  );
};

export default Header;
