import { React } from "../../../utilities";
import "./buttonStyles.scss";

export default props => {
  const { className, type, title, onClick } = props;
  return (
    <div {...{ onClick, className }}>
      <span className="button-parent darkBlue-semiBold-tiny">{title}</span>
    </div>
  );
};
