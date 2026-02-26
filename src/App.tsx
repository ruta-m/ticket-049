import { useState } from "react";
import { priceData } from "./data/priceData";
import SymbolSelector from "./components/SymbolSelector";
import ComparisonChart from "./components/ComparisonChart";
import './App.css';

function App() {
  const [selectedSymbols, setSelectedSymbols] = useState<string[]>([]);

  const toggleSymbol = (symbol: string) => {
    setSelectedSymbols((prev) =>
      prev.includes(symbol)
        ? prev.filter((s) => s !== symbol)
        : [...prev, symbol]
    );
  };

  return (
    <div style={{ padding: 40 }}>
      <h2>Stock Comparison Chart</h2>

      <SymbolSelector
        symbols={Object.keys(priceData)}
        selected={selectedSymbols}
        onToggle={toggleSymbol}
      />

      <ComparisonChart selectedSymbols={selectedSymbols} />
    </div>
  );
}

export default App;