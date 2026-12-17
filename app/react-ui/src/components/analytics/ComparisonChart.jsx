import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card } from "../ui/Card";

export function ComparisonChart({ systems }) {
  const chartData = systems
    .filter((s) => s.metrics && typeof s.metrics.recall === "number" && typeof s.metrics.f1 === "number")
    .map((s) => ({
      name: s.name,
      Recall: s.metrics.recall,
      F1: s.metrics.f1,
    }));

  const unavailableSystems = systems.filter((s) => !s.metrics).map((s) => s.name);

  if (chartData.length === 0) {
    return (
      <Card title="Recall & F1 Comparison (%)">
        <p className="text-sm text-[var(--text-muted)]">Not available</p>
      </Card>
    );
  }

  return (
    <Card
      title="Recall & F1 Comparison (%)"
      subtitle={
        unavailableSystems.length > 0
          ? `Excluded (metrics not available): ${unavailableSystems.join(", ")}`
          : "Percentage scores on evaluation split"
      }
    >
      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            margin={{ top: 12, right: 16, left: 0, bottom: 8 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
            <XAxis
              dataKey="name"
              tick={{ fill: "var(--text-main)", fontSize: 12 }}
              axisLine={{ stroke: "var(--border-subtle)" }}
              tickLine={false}
            />
            <YAxis
              domain={[0, 100]}
              unit="%"
              tick={{ fill: "var(--text-muted)", fontSize: 12 }}
              axisLine={{ stroke: "var(--border-subtle)" }}
              tickLine={false}
            />
            <Tooltip
              cursor={{ fill: "rgba(57, 217, 138, 0.08)" }}
              formatter={(value) => [`${value}%`]}
              labelStyle={{
                color: "var(--text-main)",
                fontWeight: 600,
                marginBottom: "4px",
              }}
              contentStyle={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
                borderRadius: "10px",
                color: "var(--text-main)",
                fontSize: "12px",
              }}
            />
            <Legend wrapperStyle={{ fontSize: "12px", color: "var(--text-main)" }} />
            <Bar dataKey="Recall" fill="#39D98A" radius={[6, 6, 0, 0]} maxBarSize={56} />
            <Bar dataKey="F1" fill="#087A45" radius={[6, 6, 0, 0]} maxBarSize={56} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
