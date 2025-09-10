import styles from "./ContentList.module.css";

export default function ItemCard({ item }) {
  return (
    <div>
      <img
        src={item.imagePath}
        alt={item.title}
        className={styles.image}
      />
      <div className={styles.detailsRow}>
        <div>
          <p className={styles.title}>{item.title}</p>
          <p className={styles.creator}>{item.creator}</p>
        </div>
        <p className={styles.price}>
          {item.pricingOption === 1
            ? "FREE"
            : item.pricingOption === 2
            ? "View Only"
            : `$${item.price}`}
        </p>
      </div>
    </div>
  );
}
