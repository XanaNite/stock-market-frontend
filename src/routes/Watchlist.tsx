interface Stock {
    _id: string;
    company: string;
    description: string;
    initial_price: number;
    price_2002: number;
    price_2007: number;
    symbol: string;
}

interface WatchlistProps {
  watchlist: { 
    stockId: Stock;
    addedAt: string;
    _id: string;
  }[];
};

export default function Watchlist({ watchlist }: WatchlistProps) {
  return (
    <div className="App" style={{ padding: 16 }}>
      <h1>Stock Market MERN App</h1>
      <h2>My Watchlist</h2>
      {watchlist.length === 0 ? (
        <p>No items in watchlist.</p>
      ) : (
        <ul>
          {watchlist.map((item) => {
            const stock = item.stockId || item;
            
            return (
              <li key={item._id} style={{ marginBottom: 8 }}>
                <strong>{stock.company}</strong> ({stock.symbol}) -
                <span style={{ marginLeft: 8 }}>
                  ${stock.initial_price ?? "N/A"}
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};