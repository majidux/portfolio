import { React, useState, Button, swal } from "../../../utilities";
import "./headerStyles.module.scss";

const HeaderTitle = () => {
  const [show, setShow] = useState(false);
  return (
    <div className="column d-flex">
      <span className="darkBlue-semibold-medium ">
        <span className="pink-semibold-medium">HELLO</span>, I'M MAJID DARVISH
        NEJAD
      </span>
      <span className="darkBlue-bold-xLarge small-margin-vertical">
        REACT DEVELOPER
      </span>
      <span className="gray-regular-small">
        A simple react developer who love to play video games and watch movies
      </span>
      <div className="d-flex row">
        <Button
          type={"secondary"}
          className="large-margin-vertical"
          title="Contact me"
          onClick={() =>
            swal(
              <a className="a-tag" href="tel:09127023272">
                Press here to Call me
              </a>
            )
          }
        />
      </div>
    </div>
  );
};
export default HeaderTitle;
