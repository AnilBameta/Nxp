import { useDispatch, useSelector } from "react-redux";
import { setPricing, setPriceRange, resetFilters } from "../../store/filterSlice";
import styles from "./FilterPanel.module.css";

export default function FilterPanel() {
  const dispatch = useDispatch();
  const { pricing, priceRange } = useSelector((state) => state.filters);

  console.log( pricing, 'values');
  const toggleOption = (option) => {
    if (pricing.includes(option)) {
      dispatch(setPricing(pricing.filter((p) => p !== option)));
    } else {
      dispatch(setPricing([...pricing, option]));
    }
  };

  return (
    <div className={styles.filterBar}>
  <div className={styles.filterOptions}>
    <p className={styles.filterLabel}>Pricing Options</p>

    <label>
      <input
        type="checkbox"
        checked={pricing.includes(0)}
        onChange={() => toggleOption(0)}
        className={styles.checkboxInput}
      />
      Paid
    </label>

    <label>
      <input
        type="checkbox"
        checked={pricing.includes(1)}
        onChange={() => toggleOption(1)}
        className={styles.checkboxInput}
      />
      Free
    </label>

    <label>
      <input
        type="checkbox"
        checked={pricing.includes(2)}
        onChange={() => toggleOption(2)}
        className={styles.checkboxInput}
      />
      View Only
    </label>
  </div>

  <button
    className={styles.resetButton}
    onClick={() => dispatch(resetFilters())}
  >
    Reset
  </button>
</div>
  );
}
