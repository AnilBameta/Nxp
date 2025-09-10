import React, { useState, useEffect } from "react";
import { useGetContentsQuery } from "../../store/contentApi";
import { useSelector } from "react-redux";
import ContentCard from "./ContentCard";
import SkeletonCard from "./SkeletonCard";
import styles from "./ContentList.module.css";

export default function ContentList() {
  const { data, isLoading } = useGetContentsQuery();
  const { pricing, search, sort, priceRange } = useSelector((state) => state.filters);
  const [visibleCount, setVisibleCount] = useState(12);

  // Filtering logic
  const filtered = (data || []).filter((item) => {
    const matchesPricing =
    pricing.length === 0 || pricing.includes(item.pricingOption);
    console.log("item",pricing,matchesPricing);
    const matchesSearch =
      search === "" ||
      item.creator.toLowerCase().includes(search.toLowerCase()) ||
      item.title.toLowerCase().includes(search.toLowerCase());
    const matchesPrice =
      item.pricingOption !== 0 ||
      (item.price >= priceRange[0] && item.price <= priceRange[1]);
    return matchesPricing && matchesSearch && matchesPrice;
  });

  // Sorting
  const sorted = [...filtered].sort((a, b) => {
    if (sort === "priceHigh") return (b.price || 0) - (a.price || 0);
    if (sort === "priceLow") return (a.price || 0) - (b.price || 0);
    return a.title.localeCompare(b.title);
  });

  // Infinite scroll effect
  useEffect(() => {
    const onScroll = () => {
      if (
        window.innerHeight + document.documentElement.scrollTop + 200 >=
        document.documentElement.offsetHeight
      ) {
        setVisibleCount((prev) => prev + 8);
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className={styles.gridContainer}>
      {isLoading
        ? Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)
        : sorted.slice(0, visibleCount).map((item) => (
            <ContentCard key={item.id} item={item} />
          ))}
    </div>
  );
}
