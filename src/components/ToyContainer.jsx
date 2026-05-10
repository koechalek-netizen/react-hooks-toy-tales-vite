import React from "react";
import ToyCard from "./ToyCard";

/**
 * ToyContainer receives the full toys array from App and maps each toy
 * to a ToyCard component.
 *
 * This component is intentionally "dumb" — it holds no state and simply
 * renders whatever it receives via props.
 */
function ToyContainer({ toys, onDonateToy, onLikeToy }) {
  return (
    <div id="toy-collection">
      {toys.map((toy) => (
        // key prop helps React efficiently track and reconcile list re-renders
        <ToyCard
          key={toy.id}
          toy={toy}
          onDonateToy={onDonateToy}
          onLikeToy={onLikeToy}
        />
      ))}
    </div>
  );
}

export default ToyContainer;
