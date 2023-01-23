import React from "react";
/* eslint-disable import/order */
import { Card, Col, Row } from "antd";
import './Cards.scss';
import CountUp from 'react-countup';
import { DollarOutlined, PushpinOutlined, UserOutlined } from "@ant-design/icons";

interface CardsContainerPropsType {
  players: any;
}


const CardsContainer:React.FC<CardsContainerPropsType> = ({players}) => {

  const calcYesterdayErnings = (source: any) => {
    let summ = 0;
    // eslint-disable-next-line no-return-assign
    source.map((item: { total_deposits: number; }) => (
      summ += item.total_deposits
    ))
    return summ;
  }
  
  const calcHosted = (source: any) => {
    let summ = 0;
    // eslint-disable-next-line array-callback-return
    source.map((item: { manager: string; }) => {
      if(item.manager !== "")
      summ +=1
  })
    return summ;
  }

  return (
    <div className="table-wrapper">
    <div className="table-name">Outliers</div>
    <div className="table-container">
    <div className="cards-wrapper" style={{ backgroundColor: "#fbfbfb" }}>
      <Row gutter={16}>
        <Col span={8}>
          <Card
            headStyle={{ fontSize: "22px", fontWeight: "600", color: "#fff" }}
            className="card-users"
            title="users online"
            bordered={false}
            hoverable
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                flexWrap: "nowrap",
                color: "#fff",
              }}
            >
              <UserOutlined style={{ fontSize: "30px" }} />
              <CountUp
                style={{ fontSize: "22px", fontWeight: "600" }}
                // eslint-disable-next-line react/prop-types
                end={players.length}
              />
            </div>
          </Card>
        </Col>
        <Col span={8}>
          <Card
            headStyle={{ fontSize: "22px", fontWeight: "600", color: "#fff" }}
            className="card-deposit"
            title="total deposit"
            bordered={false}
            hoverable
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                flexWrap: "nowrap",
                color: "#fff",
              }}
            >
              <DollarOutlined style={{ fontSize: "30px" }} />
              <CountUp
                style={{ fontSize: "22px", fontWeight: "600" }}
                end={calcYesterdayErnings(players)}
                suffix=" RUB"
                duration={2.75}
                separator=" "
              />
            </div>
          </Card>
        </Col>
        <Col span={8}>
          <Card
            headStyle={{ fontSize: "22px", fontWeight: "600", color: "#fff" }}
            className="card-hosted"
            title="hosted"
            bordered={false}
            hoverable
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                flexWrap: "nowrap",
                color: "#fff",
              }}
            >
              <PushpinOutlined style={{ fontSize: "30px" }} />
              <CountUp
                style={{ fontSize: "22px", fontWeight: "600" }}
                end={calcHosted(players)}
                duration={2.75}
                separator=" "
              />
            </div>
          </Card>
        </Col>
      </Row>
    </div>
    </div>
    </div>
  );
}


export default CardsContainer;

