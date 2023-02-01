/* eslint-disable react/no-unused-prop-types */
import {
  AlertOutlined,
  BankOutlined,
  CalendarOutlined,
  CoffeeOutlined,
  CrownOutlined,
  DeploymentUnitOutlined,
  DollarCircleOutlined,
  DollarOutlined,
  EuroOutlined,
  ExperimentOutlined,
  ScheduleOutlined,
  TeamOutlined,
} from "@ant-design/icons";
import React from "react";
import "./CardMessagePage.scss";

interface CardMessagePagePropsType {
  items: any;
  keyItem: any;
}

const iconsForCard = [
  TeamOutlined,
  CalendarOutlined,
  ScheduleOutlined,
  DollarOutlined,
  AlertOutlined,
  DollarCircleOutlined,
  EuroOutlined,
  ExperimentOutlined,
  CrownOutlined,
  CoffeeOutlined,
  BankOutlined,
  DeploymentUnitOutlined,
];

const CardMessagePage: React.FC<CardMessagePagePropsType> = ({
  items,
  keyItem,
}) => {
  // eslint-disable-next-line no-bitwise
  const randomColor = `#${(((1 << 24) * Math.random()) | 0).toString(16)}`;

  return keyItem !== "comment" ? (
    <div className="card-message-page__container">
      {/* <div className="card-message-page__img">{icon}</div> */}
      {iconsForCard.map((Icon) => (
        <div className="card-message-page__img">
          {" "}
          <Icon />
        </div>
      ))}
      {/* <CardMessagePageIcon icon={icon} /> */}
      <div className="card-message-page__text">
        {keyItem.split("_").join(" ")}
      </div>
      <div className="card-message-page__data">{items[keyItem]}</div>
    </div>
  ) : null;
};

export default CardMessagePage;
