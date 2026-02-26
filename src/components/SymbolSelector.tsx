import React from "react";

interface Props {
  symbols: string[];
  selected: string[];
  onToggle: (symbol: string) => void;
}

const SymbolSelector: React.FC<Props> = ({
  symbols,
  selected,
  onToggle
}) => {
  return (
    <div style={{ marginBottom: 20 }}>
      {symbols.map((symbol) => (
        <label key={symbol} style={{ marginRight: 15 }}>
          <input
            type="checkbox"
            checked={selected.includes(symbol)}
            onChange={() => onToggle(symbol)}
          />
          {symbol}
        </label>
      ))}
    </div>
  );
};

export default SymbolSelector;