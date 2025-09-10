import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
  <img
    src="https://cf.clovirtualfashion.com/web/_next/static/media/ci.d59ccea503f8946e736bdde41ff131f4.svg"
    alt="logo"
  />
  <div className={styles.optionalFeature}>
    <p>일부 기능</p>
  </div>
</header>
  );
}
