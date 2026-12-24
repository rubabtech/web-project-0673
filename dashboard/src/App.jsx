import { useState, useEffect } from 'react'
import { supabase } from './supabase'
import './App.css'

function App() {

  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    async function fetchUsers() {
      const { data, error } = await supabase
        .from('customers')
        .select('*')
        .order('id')

      if (error) {
        setError(error.message)
      } else {
        setUsers(data)
      }

      setLoading(false)
    }

    fetchUsers()
  }, [])

  const filtered = users.filter(user =>
    user.name.toLowerCase().includes(search.toLowerCase()) &&
    (filter === 'All' || user.status === filter)
  )

  return (
    <div className="dashboard">

      <aside className="sidebar">
       <img src="/logo.png.jpeg" className="logo" alt="Zohra Kitchen" />
        <h2>Zohra Kitchen</h2>
        <p>Admin Workspace</p>

        <nav>
          <a href="#overview">▦ Overview</a>
          <a href="#customers">♙ Customers</a>
        </nav>
      </aside>

      <main className="content">

        <header className="topbar">
          <h2>Customer Management</h2>
          <div className="admin">Admin</div>
        </header>

        <section className="hero" id="overview">
          <div>
            <h1>Welcome to Zohra Kitchen</h1>
            <p>Manage your customers in one place.</p>
          </div>

          <img src="/cake2 (10).jpeg" alt="Zohra Kitchen cake" />
        </section>

        <section className="stats">

          <div className="stat">
            <p>Total Customers</p>
            <h2>{users.length}</h2>
          </div>

          <div className="stat">
            <p>Active Customers</p>
            <h2>
              {users.filter(u => u.status === 'Active').length}
            </h2>
          </div>

          <div className="stat">
            <p>Cities</p>
            <h2>{new Set(users.map(u => u.city)).size}</h2>
          </div>

        </section>

        <section id="customers">

          <div className="section-header">
            <h2>Customer Directory</h2>

            <div className="filters">

              <input
                placeholder="Search customers..."
                aria-label="Search customers"
                value={search}
                onChange={e => setSearch(e.target.value)}
              />

              <select
                aria-label="Filter customers"
                value={filter}
                onChange={e => setFilter(e.target.value)}
              >
                <option>All</option>
                <option>Active</option>
                <option>Inactive</option>
              </select>

            </div>
          </div>

          {loading && <p>Loading customers...</p>}

          {error && <p>Error: {error}</p>}

          <div className="users-grid">

            {filtered.map(user => (
              <article className="user-card" key={user.id}>

                <span className={`status ${(user.status || '').toLowerCase()}`}>
                  {user.status}
                </span>

                <div className="avatar">
                  {user.name.split(' ').map(n => n[0]).join('')}
                </div>

                <h3>{user.name}</h3>
                <p>{user.city}, Pakistan</p>

                <button onClick={() => setSelected(user)}>
                  View Profile
                </button>

              </article>
            ))}

          </div>

          {!loading && !error && filtered.length === 0 &&
            <p>No customers found.</p>
          }

        </section>

        {selected && (
          <div className="overlay">

            <div className="profile">

              <h2>{selected.name}</h2>
              <p>Email: {selected.email}</p>
              <p>City: {selected.city}</p>
              <p>Status: {selected.status}</p>

              <button onClick={() => setSelected(null)}>
                Close
              </button>

            </div>

          </div>
        )}

      </main>
    </div>
  )
}

export default App