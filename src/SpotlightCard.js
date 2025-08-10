import React from "react";

function SpotlightCard({
  name,
  role,
  photo,
  isHighlighted,
  onToggleHighlight,
}) {
  return (
    <div className={`card ${isHighlighted ? "highlighted" : ""}`}>
      <img src={photo} alt={name} className="photo" />
      <h3>{name}</h3>
      <p>{role}</p>
      <button onClick={onToggleHighlight}>
        {isHighlighted ? "Unhighlight" : "Highlight"}
      </button>
    </div>
  );
}

export default SpotlightCard;
