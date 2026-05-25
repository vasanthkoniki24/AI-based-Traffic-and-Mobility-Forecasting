import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip
} from "recharts";

export default function ComparisonBars({data=[]}){

  return(
    <div style={{height:300}}>

      <ResponsiveContainer>

        <BarChart data={data}>

          <XAxis dataKey="model" />
          <YAxis />

          <Tooltip />

          <Bar
            dataKey="accuracy"
            fill="#00C8FF"
          />

        </BarChart>

      </ResponsiveContainer>

    </div>
  );
}