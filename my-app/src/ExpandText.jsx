import { useState } from "react";

function ExpandText({
  children = "",
  NumWords = 20,
  color,
  bgColor = "transparent",
  hasBorder = true,
}) {
  const [showMore, setShowMore] = useState(false);

  const ButtonStyle = {
    backgroundColor: hasBorder ? "white" : bgColor,
    color: hasBorder ? color : "blue",
    border: hasBorder ? `solid 1px ${color}` : "none",
    cursor: "pointer",
  };
  //   const text=children

  const displayText = showMore
    ? children
    : children.split(" ").slice(0, NumWords).join(" ") + "...";
  return (
    <div style={{ backgroundColor: bgColor }}>
      <p>{displayText}</p>
      <button style={ButtonStyle} onClick={() => setShowMore(!showMore)}>
        {showMore ? "Show Less" : "Show More"}
      </button>
    </div>
  );
}

export default ExpandText;
