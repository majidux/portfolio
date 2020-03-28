import { React, SocialIcon } from "../../../utilities";

const socialItems = [
  {
    network: "twitter",
    url: "https://twitter.com/majidj1993/"
  },
  {
    network: "linkedin",
    url: "https://www.linkedin.com/in/majid-darvish-nejad/"
  },
  {
    network: "codepen",
    url: "https://codepen.io/darvishnejad"
  },
  {
    network: "github",
    url: "https://github.com/majidux"
  }
];

const HeaderTitle = () => {
  return (
    <div className="header-contact-info d-flex row">
      {socialItems.map(({ network, url }) => (
        <div className="tiny-padding-horizontal network-items-parent">
          <SocialIcon
            {...{
              network,
              url,
              style: { height: 40, width: 40, transitionDuration: "0.2s" },
              className: "network-items"
            }}
          />
        </div>
      ))}
    </div>
  );
};
export default HeaderTitle;
