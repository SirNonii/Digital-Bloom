
import { useEffect, useState } from "react";

function Terminal({ onComplete }) {
  const message = [
    "Initializing Digital Bloom...",
    "Preparing something special...",
    "Growing something beautiful..."
  ];

  const [displayedLines, setDisplayedLines] = useState([]);
  const [currentLine, setCurrentLine] = useState(0);
  const [currentText, setCurrentText] = useState("");

  useEffect(() => {
    if (currentLine >= message.length) {
      const timeout = setTimeout(onComplete, 1200);
      return () => clearTimeout(timeout);
    }

    const line = message[currentLine];

    if (currentText.length < line.length) {
      const timeout = setTimeout(() => {
        setCurrentText(line.slice(0, currentText.length + 1));
      }, 55);

      return () => clearTimeout(timeout);
    }

    const timeout = setTimeout(() => {
      setDisplayedLines((previous) => [...previous, line]);
      setCurrentText("");
      setCurrentLine((previous) => previous + 1);
    }, 650);

    return () => clearTimeout(timeout);
  }, [currentText, currentLine, message, onComplete]);

  return (
    <div className="terminal-screen">
      <div className="terminal-content">
        <p className="terminal-label">DIGITAL BLOOM SYSTEM</p>

        {displayedLines.map((line, index) => (
          <p key={index}>{line}</p>
        ))}

        {currentLine < message.length && (
          <p>
            {currentText}
            <span className="terminal-cursor">▋</span>
          </p>
        )}
      </div>
    </div>
  );
}

export default Terminal;
