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
const randomColor = `#${((1<<24)*Math.random()|0).toString(16)}`;
  return (
    keyItem !== "comment" ? (
    <div className="card-message-page-container" >
      
        <div className="card-message-page-data">{items[keyItem]}</div>
          <div className="card-message-page-text">
            {keyItem.split("_").join(" ")}
          </div>
        </div>
      ) 
    : null
  );
} 

export default CardMessagePage;
