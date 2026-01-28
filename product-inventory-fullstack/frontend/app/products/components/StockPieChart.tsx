"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";

interface StockPieChartProps {
    total: number;
    lowStock: number;
}

export function StockPieChart({ total, lowStock }: StockPieChartProps) {
    const available = total - lowStock;

    const data = [
        { name: "Available Stock", value: available },
        { name: "Low Stock", value: lowStock },
    ];

    const COLORS = ["#A0522D", "#DC2626"]; // Coffee-500 for available, Red-600 for low stock

    return (
        <div className="w-full h-[300px] flex flex-col items-center justify-center">
            <h3 className="text-xl font-bold  font-mono text-coffee-800 mb-4 uppercase tracking-wide">
                Inventory Status
            </h3>
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        fill="#8884d8"
                        paddingAngle={5}
                        dataKey="value"
                    >
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                    <Tooltip
                        contentStyle={{
                            backgroundColor: 'var(--color-latte-50)',
                            borderColor: 'var(--color-coffee-200)',
                            color: 'var(--color-coffee-900)',
                            borderRadius: '8px'
                        }}
                    />
                    <Legend
                        verticalAlign="bottom"
                        height={36}
                        wrapperStyle={{ paddingTop: '20px' }}
                    />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
}
