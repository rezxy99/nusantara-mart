function SearchBar({ search, setSearch }) {
  return (
    <input
      type="text"
      placeholder="🔍 Cari Produk..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="search-input"
    />
  );
}

export default SearchBar;