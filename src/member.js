export function Member(values) {
  const a = values.Name;
  const b = values.City;
  return (
     <div className="member-box">
      <h1 className="a" >{a}</h1>
      <p  className="b">{b}</p>
    </div>
  
  );
}