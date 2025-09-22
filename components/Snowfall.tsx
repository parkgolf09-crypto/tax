import React from 'react';

const Snowfall: React.FC = () => {
  const snowflakeCount = 100;
  const snowflakes = Array.from({ length: snowflakeCount }).map((_, i) => {
    const style = {
      left: `${Math.random() * 100}vw`,
      animationDuration: `${Math.random() * 30 + 30}s`, // 30 to 60 seconds for a very slow fall
      animationDelay: `${Math.random() * 30}s`,
      fontSize: `${Math.random() * 10 + 10}px`,
      opacity: Math.random() * 0.7 + 0.3,
    };
    return <div key={i} className="snowflake" style={style}>❄️</div>;
  });

  return <div className="snowfall-container">{snowflakes}</div>;
};

export default Snowfall;
