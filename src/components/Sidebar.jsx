function Sidebar() {
  return (
    <div className="sidebar">
      <div className="logo-box">
        <span className="logo-icon">🌸</span>
        <span className="logo-text">Bloom Board</span>
      </div>

      <ul className="nav-list">
        <li className="nav-item nav-active">
          <span className="nav-icon">🏠</span>
          <span>Dashboard</span>
        </li>
        <li className="nav-item">
          <span className="nav-icon">📋</span>
          <span>Tasks</span>
        </li>
        <li className="nav-item">
          <span className="nav-icon">⚙️</span>
          <span>Settings</span>
        </li>
        <li className="nav-item">
          <span className="nav-icon">👤</span>
          <span>Profile</span>
        </li>
      </ul>

      <div className="sidebar-footer">
        <p>Made with 🤍</p>
      </div>
    </div>
  )
}

export default Sidebar