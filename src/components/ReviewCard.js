import React from 'react';

function ReviewCard({ review, viewType }) {
  const { title, author, rating, description, category, date, coffeepairing } = review;

  const cardStyle = viewType === "List" ? {
    background: "#fff",
    borderRadius: "12px",
    boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
    padding: "20px",
    display: "flex",
    gap: "20px",
    alignItems: "flex-start",
  } : {
    background: "#fff",
    borderRadius: "20px",
    boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
    padding: "24px",
    display: "flex",
    flexDirection: "column",
    height: "100%",
  };

  if (viewType === "List") {
    return (
      <div style={cardStyle}>
        <div style={{ 
          width: "80px", 
          height: "120px", 
          background: "#e4d5c7", 
          borderRadius: "8px",
          flexShrink: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#8B4B11",
          fontWeight: "bold"
        }}>
          📚
        </div>
        <div style={{ flex: 1 }}>
          <h3 style={{ margin: "0 0 8px 0", color: "#473629", fontSize: "1.3rem" }}>{title}</h3>
          <p style={{ margin: "0 0 12px 0", fontStyle: "italic", color: "#675a49" }}>by {author}</p>
          
          <div style={{ display: "flex", alignItems: "center", gap: "16px", margin: "12px 0" }}>
            <div style={{ color: "#fde047" }}>
              {"★".repeat(Math.floor(rating))}
              {rating % 1 !== 0 && "☆"}
              <span style={{ color: "#675a49", marginLeft: "6px", fontWeight: "bold" }}>{rating}</span>
            </div>
            <span style={{
              background: "#eddbc7",
              padding: "4px 12px",
              borderRadius: "16px",
              fontSize: "0.9rem",
              color: "#8B4B11"
            }}>{category}</span>
            <span style={{ color: "#a9a9a9", fontSize: "0.9rem" }}>{date}</span>
          </div>
          
          <p style={{ color: "#675a49", lineHeight: "1.5", margin: "12px 0" }}>{description}</p>
          
          <div style={{ 
            display: "flex", 
            alignItems: "center", 
            gap: "8px",
            marginTop: "16px",
            padding: "8px 12px",
            background: "#f7f4ef",
            borderRadius: "8px",
            border: "1px solid #ede9e3"
          }}>
            <span style={{ fontSize: "1.1rem" }}>☕</span>
            <span style={{ color: "#8B4B11", fontWeight: "500", fontSize: "0.95rem" }}>
              Perfect with: {coffeepairing}
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={cardStyle}>
      <div style={{ 
        height: "60px", 
        background: "#e4d5c7", 
        borderRadius: "12px",
        marginBottom: "16px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#8B4B11",
        fontSize: "2rem"
      }}>
        📚
      </div>
      
      <div style={{ flex: 1 }}>
        <h3 style={{ margin: "0 0 8px 0", color: "#473629", fontSize: "1.25rem" }}>{title}</h3>
        <p style={{ margin: "0 0 12px 0", fontStyle: "italic", color: "#675a49" }}>by {author}</p>
        
        <div style={{ margin: "12px 0", color: "#fde047" }}>
          {"★".repeat(Math.floor(rating))}
          {rating % 1 !== 0 && "☆"}
          <span style={{ color: "#675a49", marginLeft: "6px", fontWeight: "bold" }}>{rating}</span>
        </div>
        
        <p style={{ 
          color: "#675a49", 
          lineHeight: "1.4", 
          margin: "12px 0",
          display: "-webkit-box",
          WebkitLineClamp: 3,
          WebkitBoxOrient: "vertical",
          overflow: "hidden"
        }}>
          {description}
        </p>
      </div>
      
      <div style={{ marginTop: "16px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
          <span style={{
            background: "#eddbc7",
            padding: "4px 12px",
            borderRadius: "16px",
            fontSize: "0.85rem",
            color: "#8B4B11"
          }}>{category}</span>
          <span style={{ color: "#a9a9a9", fontSize: "0.85rem" }}>{date}</span>
        </div>
        
        <div style={{ 
          display: "flex", 
          alignItems: "center", 
          gap: "6px",
          padding: "6px 10px",
          background: "#f7f4ef",
          borderRadius: "8px",
          border: "1px solid #ede9e3"
        }}>
          <span style={{ fontSize: "0.9rem" }}>☕</span>
          <span style={{ color: "#8B4B11", fontWeight: "500", fontSize: "0.8rem" }}>
            {coffeepairing}
          </span>
        </div>
      </div>
    </div>
  );
}

export default ReviewCard