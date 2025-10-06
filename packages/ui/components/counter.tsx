import React, { useState } from "react";

export const Counter: React.FC = () => {
  const [count, setCount] = useState(0);

  return (
    <button 
      id="counter" 
      type="button" 
      onClick={() => setCount(count + 1)}
      className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg shadow-md transition-colors duration-200"
    >
      Count: {count}
    </button>
  );
};
