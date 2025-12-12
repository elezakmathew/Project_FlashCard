/*The path to this screen should include the deckId (i.e., /decks/:deckId/cards/new).
You must use the readDeck() function from src/utils/api/index.js to load the deck that you're adding the card to.
There is a breadcrumb navigation bar with a link to home /, followed by the name of the deck to which the cards are being added, and finally the text Add Card (e.g., Home/React Router/Add Card).
The screen displays the React Router: Add Card deck title.
A form is shown with the "front" and "back" fields for a new card. Both fields use a <textarea> tag that can accommodate multiple lines of text.
If the user clicks Save, a new card is created and associated with the relevant deck. Then the form is cleared and the process for adding a card is restarted.
If the user clicks Done, the user is taken to the Deck screen.*/
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams, useLocation } from "react-router-dom";
import { readDeck, createCard, readCard, updateCard } from "../utils/api";
import "./AddCard.css";

function AddCard() {
    const { deckId, cardId } = useParams();
    const location = useLocation();
    const isEditing = Boolean(cardId);
  const [deck, setDeck] = useState(null);
  const [front, setFront] = useState("");
  const [back, setBack] = useState("");
  const navigate = useNavigate();
    useEffect(() => {
    const loadDeck = async () => {
        const fetchedDeck = await readDeck(deckId);
        setDeck(fetchedDeck);
    };
    loadDeck();
  }, [deckId]);
    // If editing, load the existing card to prefill the form
    useEffect(() => {
        if (!isEditing) return;
        const loadCard = async () => {
            try {
                const existingCard = await readCard(cardId);
                setFront(existingCard.front || "");
                setBack(existingCard.back || "");
            } catch (error) {
                console.error("Error loading card:", error);
            }
        };
        loadCard();
    }, [isEditing, cardId]);
    const handleSubmit = async (event) => {
    event.preventDefault();     
        try {
            if (isEditing) {
                const updatedCard = {
                    id: Number(cardId),
                    deckId: Number(deckId),
                    front,
                    back,
                };
                await updateCard(updatedCard);
                navigate(`/decks/${deck.id}`);
            } else {
                const newCard = { front, back };
                await createCard(deckId, newCard);
                setFront("");
                setBack("");
            }
        } catch (error) {
            console.error(isEditing ? "Error updating card:" : "Error creating card:", error);
        }
    };
    if (!deck) {
    return <div>Loading...</div>;
    }   
    return (
    <div className="add-card-container">
      <nav aria-label="breadcrumb"> 
        <ol className="breadcrumb">     
            <li className="breadcrumb-item">
                <Link to="/">Home</Link>        
            </li>
            <li className="breadcrumb-item">
                <Link to={`/decks/${deck.id}`}>{deck.name}</Link>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
                {isEditing ? "Edit Card" : "Add Card"}
            </li>     
        </ol>
        </nav>
        <h2>{deck.name}: {isEditing ? "Edit Card" : "Add Card"}</h2>
        <form onSubmit={handleSubmit}>
        <div className="form-group">    
            <label htmlFor="cardFront">Front</label>
            <textarea
                className="form-control"
                id="cardFront"  
                value={front}
                onChange={(e) => setFront(e.target.value)}
                required    
            ></textarea>
        </div>
        <div className="form-group">    
            <label htmlFor="cardBack">Back</label>
            <textarea
                className="form-control"
                id="cardBack"  
                value={back}
                onChange={(e) => setBack(e.target.value)}   
                required 
            ></textarea>
        </div>  
        <button
            type="button"
            className="btn btn-secondary mr-2"
            onClick={() => navigate(`/decks/${deck.id}`)}   
        >
            Done  
        </button>   
        <button type="submit" className="btn btn-primary">
            Save
        </button>   
        </form>
    </div>
  );
}   
export default AddCard;