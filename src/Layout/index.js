import React from "react";
import Header from "./Header";
import NotFound from "./NotFound";
import { Route, Routes } from "react-router-dom";
import Home from "../Home/Home";
import Deck from "../Deck/Deck";
import Study from "../Study/Study";
import CreateDeck from "../Deck/CreateDeck";
import AddCard from "../Card/AddCard";


function Layout() {
  return (
    <>
      <Header />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/decks/:deckId" element={<Deck />} />
          <Route path="/decks/:deckId/study" element={<Study />} />
          <Route path="/decks/new" element={<CreateDeck />} />
          <Route path="/decks/:deckId/cards/new" element={<AddCard />} />
          <Route path="/decks/:deckId/cards/:cardId/edit" element={<AddCard />} />
          <Route path="/decks/:deckId/edit" element={<CreateDeck />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </>
  );
}

export default Layout;
