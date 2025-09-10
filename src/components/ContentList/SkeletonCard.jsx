import styles from "./ContentList.module.css";

export default function SkeletonCard() {
  return (
    <div className={styles.skeletonCard}>
  <div className={styles.skeletonImage}></div>
  <div className={styles.skeletonLine1}></div>
  <div className={styles.skeletonLine2}></div>
</div>
  );
}
