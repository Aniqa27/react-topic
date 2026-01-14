import React from 'react'
import './card2.css';

function Card2({ title, content }) {
  return (
    <div className="Card">
     <h1>{title}</h1>
     <p>{content}</p>
    </div>
  );
}

export default Card2;

