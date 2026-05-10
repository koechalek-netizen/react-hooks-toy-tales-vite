import React from "react";

/**
 * ToyCard displays a single toy's details and handles two user interactions:
 *
 * 1. Like — sends a PATCH to increment the toy's likes on the backend,
 *    then calls onLikeToy with the updated toy so App can update its state.
 *
 * 2. Donate — sends a DELETE to remove the toy from the backend,
 *    then calls onDonateToy with the toy's id so App can remove it from state.
 *
 * Both operations persist to the backend (not client-side only).
 */
function ToyCard({ toy, onDonateToy, onLikeToy }) {

  // PATCH request: increment likes by 1 and persist to backend
  function handleLike() {
    fetch(`http://localhost:3001/toys/${toy.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ likes: toy.likes + 1 }),
    })
      .then((res) => res.json())
      .then((updatedToy) => onLikeToy(updatedToy)) // pass updated toy up to App
      .catch((err) => console.error("Failed to like toy:", err));
  }

  // DELETE request: remove toy from backend, then notify App to remove from state
  function handleDonate() {
    fetch(`http://localhost:3001/toys/${toy.id}`, {
      method: "DELETE",
    })
      .then(() => onDonateToy(toy.id)) // pass deleted id up to App
      .catch((err) => console.error("Failed to donate toy:", err));
  }

  return (
    <div className="card" data-testid="toy-card">
      <h2>{toy.name}</h2>
      <img
        src={toy.image}
        alt={toy.name}
        className="toy-avatar"
      />
      <p>{toy.likes} Likes </p>
      <button className="like-btn" onClick={handleLike}>Like {"<3"}</button>
      <button className="del-btn" onClick={handleDonate}>Donate to GoodWill</button>
    </div>
  );
}

export default ToyCard;
