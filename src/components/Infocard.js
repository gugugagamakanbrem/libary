function InfoCard({ title, count, color }) {
    return (
      <div className={`info-card ${color}`}>
        <h3>{count}</h3>
        <p>{title}</p>
        <button>More info</button>
      </div>
    );
  }
  
  export default InfoCard;
  