import React, { useState } from "react";

function ProductLike({ productName }) {
  const [likes, setLikes] = useState(0);

  return (
    <div className="like-container">
      <h3>{productName}</h3>

      <p className="like-count">❤️ Likes: {likes}</p>

      <button
        className="like-button"
        onClick={() => setLikes(prev => prev + 1)}
      >
        Like
      </button>
    </div>
  );
}

export default ProductLike;