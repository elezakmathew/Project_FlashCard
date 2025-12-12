import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { readDeck } from "../utils/api";
import "./Study.css";
function Study() {
    const { deckId } = useParams();
    const [deck, setDeck] = useState(null);
    const [currentCardIndex, setCurrentCardIndex] = useState(0);
    const [isFlipped, setIsFlipped] = useState(false);
    const navigate = useNavigate();
    useEffect(() => {
        const loadDeck = async () => {
            const fetchedDeck = await readDeck(deckId);
            setDeck(fetchedDeck);
        };
        loadDeck();
    }, [deckId]);
    const handleFlip = () => {
        setIsFlipped(!isFlipped);
    };

    const handleNext = () => {
        if (currentCardIndex + 1 < deck.cards.length) {
            setCurrentCardIndex(currentCardIndex + 1);
            setIsFlipped(false);
        } else {
            const restart = window.confirm(
                "Restart cards?\n\nClick 'Cancel' to return to the home page."
            );  
            if (restart) {
                setCurrentCardIndex(0);
                setIsFlipped(false);
            } else {
                navigate("/");
            }   
        }
    };
    if (!deck) {
        return <div>Loading...</div>;
    }
    if (deck.cards.length < 3) {
        return (
            <div className="study-container">       

                <nav aria-label="breadcrumb">
                    <ol className="breadcrumb">     
                        <li className="breadcrumb-item">
                            <Link to="/">Home</Link>    
                        </li>
                        <li className="breadcrumb-item">
                            <Link to={`/decks/${deck.id}`}>{deck.name}</Link>
                        </li>
                        <li className="breadcrumb-item active" aria-current="page"> 
                            Study
                        </li>
                    </ol>
                </nav>
                <h2>Study: {deck.name}</h2>
                <div className="not-enough-cards">
                    <h3>Not enough cards.</h3>
                    <p>
                        You need at least 3 cards to study. There are {deck.cards.length}{" "}  
                        cards in this deck.
                    </p>
                    <Link to={`/decks/${deck.id}/cards/new`} className="btn btn-primary">   
                        + Add Cards
                    </Link>
                </div>
            </div>
        );
    }
    const currentCard = deck.cards[currentCardIndex];
    return (
        <div className="study-container">   

            <nav aria-label="breadcrumb">
                <ol className="breadcrumb">
                    <li className="breadcrumb-item">
                        <Link to="/">Home</Link>
                    </li>
                    <li className="breadcrumb-item">
                        <Link to={`/decks/${deck.id}`}>{deck.name}</Link>
                    </li>
                    <li className="breadcrumb-item active" aria-current="page">
                        Study
                    </li>   
                </ol>
            </nav>
            <h2>Study: {deck.name}</h2>     
            <div className="card mb-3">
                <div className="card-body">
                    <h5 className="card-title">
                        Card {currentCardIndex + 1} of {deck.cards.length}
                    </h5>   
                    <p className="card-text">
                        {isFlipped ? currentCard.back : currentCard.front}
                    </p>    
                    <button className="btn btn-secondary mr-2" onClick={handleFlip}>
                        Flip
                    </button>
                    {isFlipped && (
                        <button className="btn btn-primary" onClick={handleNext}>
                            Next
                        </button>
                    )}   
                </div>  
            </div>
        </div>
    );
}
export default Study;