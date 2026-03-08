import { useState, useEffect } from 'react'
import { Route, Routes, NavLink, Navigate } from 'react-router-dom'
import './App.css'
import Stocks from './routes/stocks'
import Watchlist from './routes/Watchlist'

function App() {
  const [watchlist, setWatchlist] = useState([]);

  const loadWatchlist = () => {
    fetch('http://localhost:3000/watchlist')
      .then(response => response.json())
      .then(data => setWatchlist(data))
      .catch(error => console.error('Error fetching watchlist:', error));
  }

  useEffect(() => {
    loadWatchlist();
  }, []);

  return (
      <div className="App">
        <nav style={{ padding: 12 }}>
          <NavLink to="/stocks" style={{ marginRight: 12 }}> Stocks</NavLink>
          <NavLink to="/watchlist"> Watchlist</NavLink>
        </nav>

        <Routes>
          <Route path="/" element={<Navigate to="/stocks" replace />} />
          <Route path="/stocks" element={<Stocks loadWatchlist={loadWatchlist} />} />
          <Route path="/watchlist" element={<Watchlist watchlist={watchlist} />} />
        </Routes>
      </div>
  )
}

export default App
