
import React from 'react';

const lightColors = ['#ff595e', '#ffca3a', '#8ac926', '#1982c4', '#6a4c93'];

const ChristmasLights: React.FC = () => {
  const lightCount = 25;
  
  return (
    <div className="w-full h-10 relative -mt-5 mb-5 overflow-hidden px-4">
      <div className="absolute top-1/2 left-0 w-full h-[2px] bg-gray-800/70"></div>
      {Array.from({ length: lightCount }).map((_, i) => {
        const color = lightColors[i % lightColors.length];
        const animationDelay = `${Math.random() * 2}s`;
        const leftPosition = `${(i / (lightCount - 1)) * 96 + 2}%`; // Position from 2% to 98%

        return (
          <div
            key={i}
            className="light"
            style={{
              backgroundColor: color,
              boxShadow: `0 0 5px ${color}, 0 0 10px ${color}`,
              animationDelay,
              left: leftPosition,
            }}
          ></div>
        );
      })}
    </div>
  );
};

export default ChristmasLights;