export default function StatusBadge({status}){

  const value = String(status || "").toLowerCase();

  return(
    <span className={`status ${value}`}>
      {status}
    </span>
  );
}