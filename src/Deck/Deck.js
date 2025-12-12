import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { readDeck, deleteDeck } from "../utils/api";
import "./Deck.css";
import CardList from "../Card/CardList";
function Deck() {
  const { deckId } = useParams();
  const [deck, setDeck] = useState(null);
  const navigate = useNavigate();
    useEffect(() => {
    const loadDeck = async () => {
        const fetchedDeck = await readDeck(deckId);
        setDeck(fetchedDeck);
    };
    loadDeck();
  }, [deckId]);
  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this deck? This action cannot be undone."
    );
    if (confirmDelete) {
      await deleteDeck(deckId);
      navigate("/");
    }
  };    
    if (!deck) {
    return <div>Loading...</div>;
    }
    return (
    <div className="deck-container">
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb">     
            <li className="breadcrumb-item">
                <Link to="/">Home</Link>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
                {deck.name}
            </li>     
        </ol>
        </nav>
        <div className="deck-details">
        <h2>{deck.name}</h2>
        <p>{deck.description}</p>
        <div className="deck-buttons">
            <Link to={`/decks/${deck.id}/edit`} className="btn btn-secondary mr-2">
                Edit
            </Link>
            <Link to={`/decks/${deck.id}/study`} className="btn btn-primary mr-2">
                Study
            </Link>
            <Link to={`/decks/${deck.id}/cards/new`} className="btn btn-primary mr-2">
                Add Cards
            </Link> 
            <button className="btn btn-danger" onClick={handleDelete}>
                Delete
            </button>   
        </div>
        <div className="cards-section">
            <h3>Cards</h3>
            <CardList deck={deck} />    
      </div>
      </div>
    </div>
  );
}
export default Deck;