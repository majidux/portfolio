import {
  React,
  useState,
  useRef,
  useEffect,
  useCallback,
  Button,
  useTransition,
  animated,
  swal
} from "../../../utilities";
import styles from "./headerStyles.module.scss";

const HeaderTitle = () => {
  const ref = useRef([]);
  const [items, set] = useState([]);
  const transitions = useTransition(items, null, {
    from: {
      opacity: 0,
      height: 0,
      innerHeight: 0,
      transform: "perspective(600px) rotateX(0deg)",
      color: "#28b4d7"
    },
    enter: [
      {
        opacity: 1,
        height: "auto",
        innerHeight: "auto"
      }
    ],
    leave: [{ color: "#0e1e45", opacity: 0, height: 0, innerHeight: 0 }],
    update: { color: "#0e1e45" }
  });

  const reset = useCallback(() => {
    ref.current.map(clearTimeout);
    ref.current = [];
    set([]);
    ref.current.push(setTimeout(() => set(["JAVASCRIPT", "DEVELOPER"]), 0));
    ref.current.push(
      setTimeout(() => set(["REACT NATIVE", "DEVELOPER"]), 1500)
    );
    ref.current.push(setTimeout(() => set(["REACT JS", "DEVELOPER"]), 3000));
  }, []);

  useEffect(() => {
    void reset();
  }, []);

  return (
    <div className="column d-flex">
      <span className="darkBlue-semibold-medium ">
        <span className="pink-semibold-medium">HELLO</span>, I'M MAJID DARVISH
        NEJAD
      </span>

      <div className="small-margin-vertical">
        {transitions.map(({ item, props: { innerHeight, ...rest }, key }) => (
          <animated.div
            className={[`${styles.transitionsItem}`]}
            key={key}
            style={rest}
            onClick={reset}
          >
            <animated.div
              style={{ overflow: "hidden", height: innerHeight }}
              className="bold-xLarge"
            >
              {item}
            </animated.div>
          </animated.div>
        ))}
      </div>

      <span className="gray-regular-small">
        A simple Frontend engineer who works with React ecosystem, loves to play video games and watch movies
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
