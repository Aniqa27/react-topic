import React, { useState } from 'react';
import './btn.css';

function Button({ text }) {
  // state to track toggle
  const [isToggled, setIsToggled] = useState(false);

  // handle click
  const handleClick = () => {
    setIsToggled(!isToggled); // toggle state
  };

  return (
    <div>
      <button
        className="my-btn"
        onClick={handleClick}
        style={{
          backgroundColor: isToggled ? 'white' : '#73d8e5',
          color: isToggled ? 'black' : 'black',
        }}
      >
        {text}
      </button>
    </div>
  );
}

export default Button;
