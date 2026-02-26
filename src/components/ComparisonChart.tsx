import React, { useMemo } from "react";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Tooltip,
    Legend
} from "chart.js";
import { Line } from "react-chartjs-2";
import { priceData } from "../data/priceData";

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Tooltip,
    Legend
);

interface Props {
    selectedSymbols: string[];
}

const colors = ["#6366f1", "#22c55e", "#f97316", "#ef4444"];

const ComparisonChart: React.FC<Props> = ({ selectedSymbols }) => {
    const chartConfig = useMemo(() => {
        if (selectedSymbols.length < 2) return null;

        const firstSymbol = selectedSymbols[0];
        const baseSeries = priceData[firstSymbol];

        const labels = baseSeries.map((d) => d.date);

        const datasets = selectedSymbols.map((symbol, index) => {
            const series = priceData[symbol];
            const baseClose = series[0].close;

            const data = series.map(
                (d) => ((d.close - baseClose) / baseClose) * 100
            );

            return {
                label: symbol,
                data,
                borderColor: colors[index % colors.length],
                backgroundColor: colors[index % colors.length],
                tension: 0.3
            };
        });

        return { labels, datasets };
    }, [selectedSymbols]);

    if (!chartConfig) {
        return <p>Select at least 2 symbols to compare.</p>;
    }

    return (
        <div style={{ height: 400 }}>
            <Line
                data={chartConfig}
                options={{
                    responsive: true,
                    plugins: {
                        tooltip: {
                            callbacks: {
                                label: (context) => {
                                    const value = context.parsed.y ?? 0;
                                    return `${context.dataset.label}: ${value.toFixed(2)}%`;
                                }
                            }
                        }
                    },
                    scales: {
                        y: {
                            title: {
                                display: true,
                                text: "% Change"
                            }
                        }
                    }
                }}
            />
        </div>
    );
};

export default ComparisonChart;