import React, { useState } from "react";

/**
 * ToyForm renders a controlled form that lets the user add a new toy.
 *
 * On submit:
 *  1. POSTs the new toy to the backend with likes initialised to 0.
 *  2. Passes the returned toy object (with its server-assigned id) up to
 *     App via the `onAddToy` prop so the list updates immediately.
 *  3. Resets the form fields back to empty strings.
 */
function ToyForm({ onAddToy }) {
  // Controlled state for each form field
  const [name, setName] = useState("");
  const [image, setImage] = useState("");

  function handleSubmit(e) {
    e.preventDefault(); // prevent default browser page-reload behaviour

    // New toys always start with 0 likes
    const toyData = { name, image, likes: 0 };

    fetch("http://localhost:3001/toys", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(toyData),
    })
      .then((res) => res.json())
      .then((savedToy) => {
        onAddToy(savedToy); // notify App to append to its toys state
        setName("");         // reset form fields after successful submission
        setImage("");
      })
      .catch((err) => console.error("Failed to create toy:", err));
  }

  return (
    <div className="container">
      <form className="add-toy-form" onSubmit={handleSubmit}>
        <h3>Create a toy!</h3>
        {/* Controlled input — value tied to state, onChange keeps them in sync */}
        <input
          type="text"
          name="name"
          placeholder="Enter a toy's name..."
          className="input-text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <br />
        <input
          type="text"
          name="image"
          placeholder="Enter a toy's image URL..."
          className="input-text"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />
        <br />
        <input
          type="submit"
          name="submit"
          value="Create New Toy"
          className="submit"
        />
      </form>
    </div>
  );
}

export default ToyForm;
