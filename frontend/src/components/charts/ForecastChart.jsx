import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Line
} from "recharts";

export default function ForecastChart({data=[]}){

  return(
    <div style={{height:320}}>

      <ResponsiveContainer width="100%" height="100%">

        <AreaChart data={data}>

          <defs>

            <linearGradient
              id="forecast"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop
                offset="0%"
                stopColor="#00E87A"
                stopOpacity={0.4}
              />

              <stop
                offset="100%"
                stopColor="#00E87A"
                stopOpacity={0}
              />

            </linearGradient>

          </defs>

          <CartesianGrid
            stroke="rgba(255,255,255,0.05)"
          />

          <XAxis dataKey="ds" />
          <YAxis />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="actual"
            stroke="#00C8FF"
            strokeWidth={2}
          />

          <Area
            type="monotone"
            dataKey="yhat"
            stroke="#00E87A"
            fill="url(#forecast)"
            strokeWidth={2}
          />

        </AreaChart>

      </ResponsiveContainer>

    </div>
  );
}