import { useDispatch, useSelector } from "react-redux";
import { setSort } from "../../store/filterSlice";
import styles from "./SortDropdown.module.css";

export default function SortDropdown() {
  const dispatch = useDispatch();
  const sort = useSelector((state) => state.filters.sort);

  return (
    <div className={styles.sortWrapper}>
  <p>Sort By</p>
  <select
    value={sort}
    onChange={(e) => dispatch(setSort(e.target.value))}
    className={styles.sortSelect}
  >
    <option className={styles.sortOption} value="name">
      Item Name
    </option>
    <option className={styles.sortOption} value="priceHigh">
      Higher Price
    </option>
    <option className={styles.sortOption} value="priceLow">
      Lower Price
    </option>
  </select>
</div>
  );
}
