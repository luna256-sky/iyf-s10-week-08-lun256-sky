function Header({ setSearch }) {
  return (
    <header>
      <h1>Community Hub</h1>

      <nav>
        <button>Home</button>
        <button>Login</button>
      </nav>

      <input
        type="text"
        placeholder="Search posts..."
        onChange={(e) => setSearch(e.target.value)}
      />
    </header>
  );
}

export default Header;