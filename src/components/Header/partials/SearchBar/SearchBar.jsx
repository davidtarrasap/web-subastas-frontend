"use client";
import { FaSearch } from "react-icons/fa";
import styles from "./styles.module.css";
import { useRouter } from "next/navigation";

export default function SearchBar({ searchQuery, setSearchQuery }) {

  const router = useRouter();

  const handleSearch = () => {
    const trimQuery = searchQuery.trim();
    setSearchQuery(trimQuery);
    if (trimQuery) {
      router.push(`/search?query=${encodeURIComponent(trimQuery)}`);
    }
    // setSearchQuery(searchQuery ? searchQuery.trim() : "");
  };

  return (
    <div className={styles.searchContainer}>
      <div className={styles.searchBar}>
        <FaSearch className={styles.icon} />
        <input
          type="text"
          placeholder="Buscar..."
          className={styles.searchInput}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <select className={styles.categorySelect}>
          <option value="all">Todas las categorías</option>
          <option value="toys">Juguetes</option>
          <option value="fashion">Moda</option>
          <option value="home">Casa</option>
          <option value="sports">Deportes</option>
          <option value="collection">Coleccionismo</option>
          <option value="electronics">Electrodomésticos</option>
        </select>
      </div>
      <button type="button" className={styles.button} onClick={handleSearch}>Search</button>
    </div>
  );
}
