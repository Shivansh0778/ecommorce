import React from "react";
import Card from "./Card";

const CardList = ({ cards, className }) => {
  return (
    <div className={className}>
      {cards.map((card) => (
        <Card
          key={card.id}
          description={card.description}
          title={card.title}
          images={card.images}
          link={card.link}
          path={card.path}
        />
      ))}
    </div>
  );
};

export default CardList;
