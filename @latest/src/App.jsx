import React, { useState } from "react";
import "./App.css";

function App() {
  const [letter, setLetter] = useState("");
  const [result, setResult] = useState("");

  const checkLetter = () => {
    if (letter.length !== 1 || !/[a-zA-Z]/.test(letter)) {
      setResult("Please enter a single alphabet letter.");
      return;
    }

    const vowels = ["a", "e", "i", "o", "u"];

    if (vowels.includes(letter.toLowerCase())) {
      setResult(`${letter} is a Vowel.`);
    } else {
      setResult(`${letter} is a Consonant.`);
    }
  };

  return (
    <div className="container">
      <h1>Vowel or Consonant Checker</h1>

      <input
        type="text"
        maxLength="1"
        placeholder="Enter a letter"
        value={letter}
        onChange={(e) => setLetter(e.target.value)}
      />

      <button onClick={checkLetter}>Check</button>

      {result && <h2>{result}</h2>}
    </div>
  );
}

export default App;