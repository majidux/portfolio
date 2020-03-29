import {
  React,
  useState,
  useEffect,
  useSpring,
  animated
} from "../../../utilities";
import styles from "./headerStyles.module.scss";

const calc = (x, y) => [x - window.innerWidth / 2, y - window.innerHeight / 2];
// const trans1 = (x, y) => `translate3d(${x / 10}px,${y / 10}px,0)`;
const trans2 = (x, y) => `translate3d(${-x / 8 - 20}px,${-y / 20 + 50}px,0)`;
const trans3 = (x, y) => `translate3d(${x / 8 + 10}px,${-y / 30}px,0)`;
const trans4 = (x, y) => `translate3d(${x / 8 - 50}px,${-y / 20 + 150}px,0)`;

const HeaderPhoto = () => {
  const [props, set] = useSpring(() => ({
    xy: [0, 0],
    config: { mass: 10, tension: 550, friction: 140 }
  }));
  return (
    <div className={styles.headerPhotoPontainer}>
      <animated.div
        onMouseMove={({ clientX: x, clientY: y }) => set({ xy: calc(x, y) })}
        className={styles.card1}
        // style={{ transform: props.xy.interpolate(trans1) }}
      />
      <animated.div
        className={styles.card2}
        style={{ transform: props.xy.interpolate(trans2) }}
      />
      <animated.div
        className={styles.card3}
        style={{ transform: props.xy.interpolate(trans3) }}
      />
      <animated.div
        className={styles.card4}
        style={{ transform: props.xy.interpolate(trans4) }}
      />
    </div>
  );
};

export default HeaderPhoto;
