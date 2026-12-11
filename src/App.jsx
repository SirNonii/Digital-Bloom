
import { useState } from "react";
import ParticleBouquet from "./components/ParticleBouquet";
import Terminal from "./components/Terminal";
import "./styles/digitalBloom.css";

function App() {
  const [showBouquet, setShowBouquet] = useState(false);
  const [showPoem, setShowPoem] = useState(false);

  return (
    <>
      {!showBouquet ? (
        <Terminal onComplete={() => setShowBouquet(true)} />
      ) : (
        <main className="digital-bloom">
          <h1>Digital Bloom</h1>
          <p>Something special is growing❤️...</p>

          <ParticleBouquet
            onComplete={() => setShowPoem(true)}
          />

          {showPoem && (
            <section className="poem">
              <p>Some feelings bloom quietly,</p>
              <p>Like flowers beneath the morning dew.</p>
              <p>They take their time, they find their roots,</p>
              <p>And grow in ways the heart knows true.</p>

              <p>If words were petals, I'd let them fall,</p>
              <p>Each one carrying a feeling untold.</p>
              <p>For even the smallest flower can hold</p>
              <p>A beauty greater than words can unfold.</p>
            </section>
          )}
        </main>
      )}
    </>
  );
}

export default App;
