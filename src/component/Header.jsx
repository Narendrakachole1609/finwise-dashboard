function Header({ dark, setDark }) {
  return (
   <div className="header">
  <div>
  <h1>Finance Dashboard</h1>
  <p>Track your income & expenses</p>
</div>

  <div className="header-actions">
    <select className="role-select">
      <option>Admin</option>
      <option>User</option>
    </select>

    <button 
      className="dark-toggle"
      onClick={() => setDark(!dark)}
    >
      {dark ? "☀ Light" : "🌙 Dark"}
    </button>
  </div>
</div>
  );
}


export default Header;