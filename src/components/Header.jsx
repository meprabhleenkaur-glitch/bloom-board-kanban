function Header(props) {
  const today = new Date()
  const dateOptions = { weekday: 'long', month: 'long', day: 'numeric' }
  const formattedDate = today.toLocaleDateString('en-US', dateOptions)

  function getGreeting() {
    const hour = today.getHours()
    if (hour < 12) {
      return 'Good morning'
    } else if (hour < 17) {
      return 'Good afternoon'
    } else {
      return 'Good evening'
    }
  }

  return (
    <div className="header">
      <div className="header-left">
        <h2 className="greeting">{getGreeting()} ✨</h2>
        <p className="header-date">{formattedDate}</p>
      </div>

      <div className="header-right">
        <input
          className="search-bar"
          type="text"
          placeholder="Search tasks..."
          value={props.searchText}
          onChange={(e) => props.onSearchChange(e.target.value)}
        />

        <button className="add-task-btn" onClick={props.onAddClick}>
          + Add Task
        </button>
      </div>
    </div>
  )
}

export default Header