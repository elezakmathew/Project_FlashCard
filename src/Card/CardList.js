//create a list to display cards in a deck
//Each card in the deck:

//Is listed on the page under the "Cards" heading.

import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { readDeck, deleteCard } from "../utils/api";
import Card from "./Card";
import "./CardList.css"; 
//cards under a deck is passed as props to Card component to display each card   
function CardList({ deck }) {
    const [cards, setCards] = useState(deck.cards || []);
    const { deckId } = useParams(); 

    const handleDelete = async (cardId) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this card? This action cannot be undone."
        );
        if (confirmDelete) {
            try {
                await deleteCard(cardId);
                setCards((currentCards) =>
                    currentCards.filter((card) => card.id !== cardId)
                );
            } catch (error) {
                console.error("Error deleting card:", error);
            }   
        }
    };

    useEffect(() => {
        setCards(deck.cards || []);
    }, [deck]);
    return (
        <div className="card-list">
            {cards.length === 0 ? (         
                <p>No cards available in this deck.</p>
            ) : (
                cards.map((card) => (   
                    <Card key={card.id} card={card} onDelete={handleDelete} />
                ))
            )}
        </div>
    );
}
export default CardList;

//Shows a question and the answer to the question.
//Has an Edit button that takes the user to the Edit Card screen when clicked.
//Has a Delete button that allows that card to be deleted.
