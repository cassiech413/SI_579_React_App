import './App.css';

import { defaultEntries } from "./util";
import MemoryItem from "./components/MemoryItem";
import Header from "./components/Header";
import AddMemory from "./components/AddMemory";
import { useState } from "react";

function App() {
  const [memories, setMemories] = useState(() => {
    const storedMemories = localStorage.getItem('stored.memories');
    const startingMemories = storedMemories ? JSON.parse(storedMemories) : [...defaultEntries];
    return [...startingMemories].sort((a, b) => a.date - b.date);
  });

  return (
    <div className="App">
      <Header />
      <main className="container">
        <AddMemory memories={memories} setMemories={setMemories} />
        <h2 className="mt-4 p-2 bg-white text-center">⭐️⭐⭐🦄🌈Memories🌈🦄⭐⭐⭐</h2>

        {memories.map((memory) => (
          <MemoryItem
            key={`${memory.title}-${memory.date}`}
            thisMemory={memory}
            setMemories={setMemories}
          />
        ))}
      </main>
    </div>
  );
}

export default App;
