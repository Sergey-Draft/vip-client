/* eslint-disable react/no-unused-prop-types */
import React from "react";
import "./CardMessagePage.scss";

interface CardMessagePagePropsType {
  items: any;
  keyItem: any;
}

const CardMessagePage: React.FC<CardMessagePagePropsType> = ({
  items,
  keyItem,
}) => {
  // eslint-disable-next-line no-bitwise
  const randomColor = `#${(((1 << 24) * Math.random()) | 0).toString(16)}`;

  return keyItem !== "comment" ? (
    <div className="card-message-page__container">
      <div className="card-message-page__img" />
      <div className="card-message-page__text">
        {keyItem.split("_").join(" ")}
      </div>
      <div className="card-message-page__data">{items[keyItem]}</div>
    </div>
  ) : null;
};

export default CardMessagePage;
