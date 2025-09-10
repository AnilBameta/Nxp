import { useDispatch, useSelector } from "react-redux";
import { setSearch } from "../../store/filterSlice";
import SearchIcon from '../../assets/images/SearchIcon.jsx';
import styles from "./SearchBar.module.css";

export default function SearchBar() {
  const dispatch = useDispatch();
  const search = useSelector((state) => state.filters.search);

  return (
    <div className={styles.searchWrapper}>
  <input
    type="text"
    placeholder="Find the items you're looking for"
    value={search}
    onChange={(e) => dispatch(setSearch(e.target.value))}
    className={styles.searchInput}
  />
  <div className={styles.searchIcon}>
    <SearchIcon />
  </div>
</div>
  );
}
