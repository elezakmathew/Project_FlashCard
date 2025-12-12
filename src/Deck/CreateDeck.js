/*The path to this screen should be /decks/new.
There is a breadcrumb navigation bar with a link to home / followed by the text Create Deck (i.e., Home/Create Deck).
A form is shown with the appropriate fields for creating a new deck.
The name field is an <input> field of type text.
The description field is a <textarea> field that can be multiple lines of text.
If the user clicks Submit, the user is taken to the Deck screen.
If the user clicks Cancel, the user is taken to the Home screen.*/
import React, { useState, useEffect } from "react";
import { Link, useNavigate, useParams,useLocation } from "react-router-dom";
import { createDeck, readDeck, updateDeck } from "../utils/api";
import "./CreateDeck.css";
function CreateDeck() {
  const { deckId } = useParams();
  const location = useLocation();
  const isEditing = Boolean(deckId);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (!isEditing) return;
    const loadDeck = async () => {
      try {
        const deck = await readDeck(deckId);
        setName(deck.name || "");
        setDescription(deck.description || "");
      } catch (error) {
        console.error("Error loading deck:", error);
      }
    };
    loadDeck();
  }, [isEditing, deckId]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      if (isEditing) {
        const updatedDeck = {
          id: Number(deckId),
          name,
          description,
        };
        await updateDeck(updatedDeck);
        navigate(`/decks/${deckId}`);
      } else {
        const newDeck = {
          name: name,
          description: description,
        };
        const createdDeck = await createDeck(newDeck);
        navigate(`/decks/${createdDeck.id}`);
      }
    } catch (error) {
      console.error(isEditing ? "Error updating deck:" : "Error creating deck:", error);
    }
  };
    return (
    <div className="create-deck-container">
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb">     
            <li className="breadcrumb-item">
                <Link to="/">Home</Link>    
            </li>
            <li className="breadcrumb-item active" aria-current="page">
                {isEditing ? "Edit Deck" : "Create Deck"}
            </li>     
        </ol>
        </nav>

        <h2>{isEditing ? "Edit Deck" : "Create Deck"}</h2>
        <form onSubmit={handleSubmit}>
        <div className="form-group">
            <label htmlFor="deckName">Name</label>
            <input
                type="text" 
                className="form-control"
                id="deckName"
                value={name}    
                onChange={(e) => setName(e.target.value)}
                required
            />  
        </div>
        <div className="form-group">
            <label htmlFor="deckDescription">Description</label>
            <textarea
                className="form-control"
                id="deckDescription"    
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
            ></textarea>    
        </div>
        <button
            type="button"
            className="btn btn-secondary mr-2"
            onClick={() => navigate(-1)}
        >
            Cancel  
        </button>
        <button type="submit" className="btn btn-primary">
            Submit
        </button>
        </form>
    </div>
  );
}
export default CreateDeck;