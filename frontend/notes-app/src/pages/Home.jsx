import React from "react";
import NavBar from "../components/NavBar";
import NoteCard from "../components/cards/NoteCard";

const Home = () => {
  return (
    <>
      <NavBar />
      <div className="container mx-auto">
        <NoteCard
          title={"10Pearls Internship"}
          date={"08 Dec 2026"}
          content={"10Pearls Internship"}
          tags={"#meeting"}
          isPinned={true}
          onEdit={() => {}}
          onDelete={() => {}}
          onPinNote={() => {}}
        />
      </div>
    </>
  );
};

export default Home;
