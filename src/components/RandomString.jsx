import { useState, useCallback, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

const RandomString = () => {
  const [strings, setStrings] = useState([]);

  const generateString = useCallback(() => {
    const newString = uuidv4().slice(0, 8); // 8-char random string
    setStrings((prev) => [newString, ...prev]);
  }, []);

  useEffect(() => {
    generateString(); // Generate one on page load
  }, [generateString]);

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1 className="text-3xl font-bold text-center mb-4">Random String Generator</h1>
      <div className="flex justify-center mb-4">
        <button
          className="px-4 py-2 bg-green-500 text-white rounded"
          onClick={generateString}
        >
          Generate Random String
        </button>
      </div>
      <ul className="space-y-2">
        {strings.map((str) => (
          <li key={str} className="p-2 border border-gray-300 rounded">{str}</li>
        ))}
      </ul>
    </div>
  );
};

export default RandomString;
