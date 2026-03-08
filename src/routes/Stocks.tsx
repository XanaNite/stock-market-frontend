import { useEffect, useState } from 'react';

interface Stock {
    _id: string;
    company: string;
    description: string;
    initial_price: number;
    price_2002: number;
    price_2007: number;
    symbol: string;
}

function computeColor(stock: Stock | null): string {
    if (!stock) return "black";

    const current = stock.initial_price;
    const compare = stock.price_2007;

    if (typeof current === "number" && typeof compare === "number") {
        return current >= compare ? "green" : "red";
    }

    return "black";
}

const addToWatchlist = ({ stock, loadWatchlist }: { stock: Stock; loadWatchlist: () => void }) => {
    console.log('Adding to watchlist:', stock);
    fetch('http://localhost:3000/watchlist', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ stockId: stock._id })
    })
    .then(response => response.json())
    .then(data => {
        console.log('Added to watchlist:', data);
        alert(`Added ${data.company} to watchlist!`);
        loadWatchlist(); // Refresh the watchlist after adding a new item
    })
    .catch(error => console.error('Error adding to watchlist:', error));
};

export default function Stocks({ loadWatchlist }: { loadWatchlist: () => void }) {
    const [stocks, setStocks] = useState([]);

    useEffect(() => {
        fetch('http://localhost:3000/stocks')
            .then(response => response.json())
            .then(data => setStocks(data))
            .catch(error => console.error('Error fetching stocks:', error));
    }, []);

    return (
        <div className="App" style={{ padding: 16 }}>
            <h1>Stock Market MERN App</h1>
            <h2>Stocks</h2>
            <ul>
            {stocks.map((stock: Stock) => (
                <li key={stock._id || stock.symbol} style={{ marginBottom: 8 }}>
            <strong>{stock.company}</strong> ({stock.symbol}) -
            <span style={{ color: computeColor(stock), marginLeft: 8 }}>
              ${stock.initial_price ?? "N/A"}
            </span>
            <button
              style={{ marginLeft: 12 }}
              onClick={() => addToWatchlist({ stock, loadWatchlist })}
            >
              Add to My Watchlist
            </button>
          </li>
            ))}
            </ul>
        </div>
    )
}