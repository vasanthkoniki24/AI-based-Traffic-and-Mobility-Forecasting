export default function KPITile({
  value,
  label,
  endpoint,
  color="var(--accent-cyan)"
}){

  return(
    <div
      className="panel kpi"
      style={{
        borderColor:color
      }}
    >
      <div
        style={{
          color
        }}
      >
        ●
      </div>

      <div className="kpi-value">
        {value}
      </div>

      <div className="kpi-label">
        {label}
      </div>

      <div className="endpoint">
        {endpoint}
      </div>
    </div>
  );
}