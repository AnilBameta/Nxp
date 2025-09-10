import React from "react";
import Header from "../components/Header/Header";
import SearchBar from "../components/Search/SearchBar";
import FilterPanel from "../components/Filters/FilterPanel";
import SortDropdown from "../components/Sorting/SortDropdown";
import ContentList from "../components/ContentList/ContentList";
import styles from "./Dashboard.module.css";

export default function Dashboard() {
  return (
    <div>
      <Header />
    <div className={styles.container}>
      <div className={styles.controls}>
        <SearchBar />
        <FilterPanel />
        <SortDropdown />
      </div>
      <ContentList />
    </div>
    </div>
  );
}
