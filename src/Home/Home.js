//	Shows a list of decks with options to create, study, view, or delete a deck
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { listDecks, deleteDeck } from "../utils/api";
import DeckList from "../Deck/DeckList";
import "./Home.css";

function Home() {
  const [decks, setDecks] = useState([]);
    useEffect(() => {
    const abortController = new AbortController();
    async function fetchDecks() {
        try {
            const deckData = await listDecks(abortController.signal);
            setDecks(deckData);
        } catch (error) {
            if (error.name !== "AbortError") {
                throw error;
            }
        }
    }
    fetchDecks();
    return () => {
        abortController.abort();
    };
}, []);     
    const handleDelete = async (deckId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this deck? This action cannot be undone."
    );  
    if (confirmDelete) {
        try {
            await deleteDeck(deckId);
            setDecks((currentDecks) =>
                currentDecks.filter((deck) => deck.id !== deckId)
            );
        } catch (error) {
            console.error("Error deleting deck:", error);
        }
    }
};
    return (
    <div className="home-container">
      <div className="mb-3">
        <Link to="/decks/new" className="btn btn-primary">      
            + Create Deck
        </Link>
        </div>      
        <DeckList decks={decks} onDelete={handleDelete} />
    </div>
  );
}   
export default Home;

