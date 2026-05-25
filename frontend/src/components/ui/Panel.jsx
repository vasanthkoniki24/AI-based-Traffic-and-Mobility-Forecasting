export default function Panel({
  title,
  children
}){

  return(
    <div className="panel">

      {title && (
        <div
          style={{
            marginBottom:18,
            fontWeight:700,
            color:"var(--accent-cyan)"
          }}
        >
          {title}
        </div>
      )}

      {children}

    </div>
  );
}