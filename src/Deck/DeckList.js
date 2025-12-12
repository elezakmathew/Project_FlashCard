//Shows all of the information about a specified deck with options to edit or add cards to the deck, navigate to the study screen, or delete the deck
import React from "react";
import { Link } from "react-router-dom";
import "./DeckList.css";
function DeckList({ decks, onDelete }) {
  return (
    <div className="deck-list"> 
        {decks.map((deck) => (
        <div className="card mb-3" key={deck.id}>
          <div className="card-body">
            <div className="d-flex justify-content-between">
                <h5 className="card-title">{deck.name}</h5> 
                <span>{deck.cards.length} cards</span>
            </div>
            <p className="card-text">{deck.description}</p> 
            <div>
                <Link to={`/decks/${deck.id}`} className="btn btn-secondary mr-2">
                    View
                </Link>
                <Link to={`/decks/${deck.id}/study`} className="btn btn-primary mr-2">
                    Study
                </Link>
                <button
                    className="btn btn-danger"  
                    onClick={() => onDelete(deck.id)}
                >
                    Delete
                </button>
            </div>
          </div>
        </div>
        ))} 
    </div>
  );
}
export default DeckList;