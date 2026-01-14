import React from 'react'
import './card.css';

function Card({ title, content }) {
  return (
    <div className="Card">
     <h1>{title}</h1>
     <p>{content}</p>
    </div>
  );
}

export default Card;

