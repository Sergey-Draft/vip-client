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
  items: {
    [keyItem: string]: string
  }
  keyItem: string;
}

const iconsForCard = [
  <TeamOutlined />,
  <CalendarOutlined /> ,
  <ScheduleOutlined />,
  <DollarOutlined />,
  <AlertOutlined />,
  <DollarCircleOutlined />,
  <EuroOutlined />,
  <ExperimentOutlined />,
  <CrownOutlined />,
  <CoffeeOutlined />,
  <BankOutlined />,
  <DeploymentUnitOutlined />,
];

const CardMessagePage: React.FC<CardMessagePagePropsType> = ({
  items,
  keyItem,
}) => (
 keyItem !== "comment" ? (
    <div className="card-message-page__container">
        <div className="card-message-page__img">
        {iconsForCard[Math.floor(Math.random() * iconsForCard.length)]}
        </div>
      <div className="card-message-page__text">
        {keyItem.split("_").join(" ")}
      </div>
      <div className="card-message-page__data">{items[keyItem]}</div>
    </div>
  ) : null
);

export default CardMessagePage;
