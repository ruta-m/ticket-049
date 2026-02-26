// export type PricePoint = {
//   date: string;
//   close: number;
// };

// export const priceData: Record<string, PricePoint[]> = {
//   AAPL: [
//     { date: "2024-01-01", close: 100 },
//     { date: "2024-01-02", close: 102 },
//     { date: "2024-01-03", close: 101 },
//     { date: "2024-01-04", close: 105 },
//     { date: "2024-01-05", close: 110 }
//   ],
//   MSFT: [
//     { date: "2024-01-01", close: 200 },
//     { date: "2024-01-02", close: 202 },
//     { date: "2024-01-03", close: 198 },
//     { date: "2024-01-04", close: 205 },
//     { date: "2024-01-05", close: 210 }
//   ],
//   GOOGL: [
//     { date: "2024-01-01", close: 300 },
//     { date: "2024-01-02", close: 303 },
//     { date: "2024-01-03", close: 310 },
//     { date: "2024-01-04", close: 315 },
//     { date: "2024-01-05", close: 320 }
//   ]
// };

export type PricePoint = {
  date: string;
  close: number;
};

function generateSeries(
  startPrice: number,
  days: number,
  volatility: number
): PricePoint[] {
  const data: PricePoint[] = [];
  let currentPrice = startPrice;

  for (let i = 0; i < days; i++) {
    const date = new Date(2024, 0, i + 1)
      .toISOString()
      .split("T")[0];

    // Controlled random walk
    const changePercent =
      (Math.random() - 0.5) * volatility;

    currentPrice =
      currentPrice + currentPrice * changePercent;

    data.push({
      date,
      close: Number(currentPrice.toFixed(2))
    });
  }

  return data;
}

export const priceData: Record<string, PricePoint[]> = {
  AAPL: generateSeries(100, 30, 0.04),
  MSFT: generateSeries(200, 30, 0.03),
  GOOGL: generateSeries(300, 30, 0.05)
};