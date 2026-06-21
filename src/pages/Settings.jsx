function Settings() {
  return (
    <div className="page-container">

      <h1>⚙ Settings</h1>

      <div className="settings-card">
        <h3>Theme</h3>

        <button
          className="setting-btn"
          onClick={() => {
            const isDark =
              document.body.classList.contains("dark");

            if (isDark) {
              document.body.classList.remove("dark");
              localStorage.setItem("theme", "light");
            } else {
              document.body.classList.add("dark");
              localStorage.setItem("theme", "dark");
            }
          }}
        >
          🌙 Toggle Theme
        </button>
      </div>

      <div className="settings-card">
        <h3>Data Management</h3>

        <button
          className="danger-btn"
          onClick={() => {

            const confirmDelete =
              window.confirm(
                "Delete all transactions?"
              );

            if (!confirmDelete) return;

            localStorage.removeItem(
              "transactions"
            );

            window.location.reload();
          }}
        >
          🗑 Clear All Data
        </button>
      </div>

 <div className="coming-soon">
        🚀 More Settings Coming Soon
      </div>
    </div>
  );
}

export default Settings;