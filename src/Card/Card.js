/*Each card in the deck:

Is listed on the page under the "Cards" heading.
Shows a question and the answer to the question.
Has an Edit button that takes the user to the Edit Card screen when clicked.
Has a Delete button that allows that card to be deleted. */
import React from "react";
import { Link } from "react-router-dom";
import "./Card.css";
function Card({ card, onDelete }) {
    return (
        <li className="list-group-item">
            <div className="row">
                <div className="col-md-6" style={{ minHeight: '120px' }}>
                    <h5>Question</h5>
                    <p>{card.front}</p>
                </div>
                <div className="col-md-6" style={{ minHeight: '120px' }}>
                    <h5>Answer</h5>
                    <p>{card.back}</p>
                </div>
            </div>
            <div>
                <Link to={`/decks/${card.deckId}/cards/${card.id}/edit`} className="btn btn-secondary mr-2">
                    Edit
                </Link>
                <button
                    className="btn btn-danger"
                    onClick={() => onDelete(card.id)}
                >
                    Delete
                </button>
            </div>
        </li>
    );
}
export default Card;