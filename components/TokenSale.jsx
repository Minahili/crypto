"use client";
import { PieChart, Pie, Cell, ResponsiveContainer, Label } from "recharts";

const data = [
  { name: "Financial Overhead", value: 38.2, display: "38.2%" },
  { name: "Bonus & fund", value: 29.6, display: "29.6%" },
  { name: "Infrastructure", value: 20.4, display: "20.4%" },
  { name: "Gift Code Inventory", value: 20.93, display: "20.93%" },
];

const COLORS = ["#1D4ED8", "#3B82F6", "#60A5FA", "#93BBFD"];

// Custom label component to show percentages on segments
const renderCustomLabel = ({
  cx,
  cy,
  midAngle,
  innerRadius,
  outerRadius,
  percent,
  index,
}) => {
  const RADIAN = Math.PI / 180;
  // Position the label between inner and outer radius
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <text
      x={x}
      y={y}
      fill="white"
      textAnchor={x > cx ? "start" : "end"}
      dominantBaseline="central"
      className="font-bold text-sm"
    >
      {data[index].display}
    </text>
  );
};

export default function TokenSale() {
  return (
    <section id="roadmap" className="py-24 bg-gradient-to-br from-blue-50 via-slate-50 to-blue-50 relative overflow-hidden">
      {/* Decorative background circles */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100 rounded-full filter blur-3xl opacity-30"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-200 rounded-full filter blur-3xl opacity-20"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Chart Section */}
          <div className="w-full h-[400px] flex items-center justify-center">
            <div className="w-full h-full max-w-md">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    innerRadius={90}
                    outerRadius={150}
                    paddingAngle={2}
                    dataKey="value"
                    label={renderCustomLabel}
                    labelLine={false}
                  >
                    {data.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index]}
                        strokeWidth={0}
                      />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Right Content */}
          <div>
            <p className="text-blue-600 font-bold text-sm uppercase tracking-wider mb-2">
              TOKEN
            </p>

            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              Token Sale
            </h2>

            <p className="text-gray-600 mt-6 leading-relaxed text-base">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus
              condimentum tellus at lectus pulvinar, id auctor felis iaculis. In
              vestibulum neque sem, at dapibus justo facilisis in.
            </p>

            <div className="mt-8 space-y-3">
              {data.map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <span
                    className="w-5 h-5 rounded-full flex-shrink-0 shadow-md"
                    style={{ backgroundColor: COLORS[index] }}
                  ></span>
                  <p className="text-gray-700 text-sm font-medium">
                    {item.value}% {item.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
