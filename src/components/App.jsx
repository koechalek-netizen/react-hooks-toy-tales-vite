import React, { useState, useEffect } from "react";

import Header from "./Header";
import ToyForm from "./ToyForm";
import ToyContainer from "./ToyContainer";

/**
 * App is the root component and single source of truth for toy data.
 *
 * Responsibilities:
 * - Holds the `toys` array in state (fetched from the backend on mount)
 * - Holds `showForm` boolean to toggle the ToyForm visibility
 * - Provides handlers to child components for adding, liking, and donating toys
 */
function App() {
  const [showForm, setShowForm] = useState(false);

  // Master list of toys — fetched from the backend and kept in sync
  const [toys, setToys] = useState([]);

  // Fetch all toys once when the component first mounts
  useEffect(() => {
    fetch("http://localhost:3001/toys")
      .then((res) => res.json())
      .then((data) => setToys(data))
      .catch((err) => console.error("Failed to load toys:", err));
  }, []); // empty array → runs once on mount only

  function handleClick() {
    setShowForm((showForm) => !showForm);
  }

  // Handler: append a newly created toy to state after a successful POST
  function handleAddToy(newToy) {
    setToys((prevToys) => [...prevToys, newToy]);
  }

  // Handler: remove a donated toy from state after a successful DELETE
  function handleDonateToy(deletedId) {
    setToys((prevToys) => prevToys.filter((toy) => toy.id !== deletedId));
  }

  // Handler: replace the updated toy in state after a successful PATCH
  // Using map preserves the original order of toys in the list
  function handleLikeToy(updatedToy) {
    setToys((prevToys) =>
      prevToys.map((toy) => (toy.id === updatedToy.id ? updatedToy : toy))
    );
  }

  return (
    <>
      <Header />
      {showForm ? <ToyForm onAddToy={handleAddToy} /> : null}
      <div className="buttonContainer">
        <button onClick={handleClick}>Add a Toy</button>
      </div>
      {/* Pass the toys array and all handlers down to ToyContainer */}
      <ToyContainer
        toys={toys}
        onDonateToy={handleDonateToy}
        onLikeToy={handleLikeToy}
      />
    </>
  );
}

export default App;
