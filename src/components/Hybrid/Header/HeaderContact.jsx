import { React, SocialIcon } from "../../../utilities";
import styles from "./headerStyles.module.scss";

const socialItems = [
  {
    key: 1,
    network: "linkedin",
    url: "https://www.linkedin.com/in/majid-darvish-nejad/"
  },
  {
    key: 2,
    network: "codepen",
    url: "https://codepen.io/darvishnejad"
  },
  {
    key: 3,
    network: "github",
    url: "https://github.com/majidux"
  },
  {
    key: 0,
    network: "twitter",
    url: "https://twitter.com/majidj1993/"
  }
];

const HeaderTitle = () => {
  return (
    <div className={[`${styles.headerContactInfo} d-flex row`]}>
      {socialItems.map(({ network, url, key }) => (
        <div
          {...{ key }}
          className={[`${styles.networkItemsParent} tiny-padding-horizontal`]}
        >
          <SocialIcon
            {...{
              network,
              url,
              style: { height: 40, width: 40, transitionDuration: "0.2s" },
              className: styles.networkItems
            }}
          />
        </div>
      ))}
    </div>
  );
};
export default HeaderTitle;
