/* eslint-disable no-return-assign */
import React from "react";
/* eslint-disable import/order */
import { Card, Col, Row } from "antd";
import "./Cards.scss";
import "intro.js/introjs.css";
import CountUp from "react-countup";
import {
  DollarOutlined,
  PushpinOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { Steps, Hints } from "intro.js-react";

interface CardsContainerPropsType {
  players: any;
}

const CardsContainer: React.FC<CardsContainerPropsType> = ({ players }) => {
  //   const [enabled,setEnabled] = React.useState(true)
  //   const [initialStep,setInitialStep] = React.useState(0)

  //   const onExit = () => {
  //     setEnabled(false)
  // }

  // const steps = [
  //   {
  //     element: '.table-name',
  //     intro: 'test 1',
  //     position: 'right',
  //   },
  //   {
  //     element: '.cards-wrapper',
  //     intro: 'card-wrapper description',
  //   },
  //   {
  //     element: '.card-hosted',
  //     intro: 'hello',
  //   },
  // ];

  const calcYesterdayErnings = (source: any) => {
    let summ = 0;
    // eslint-disable-next-line no-return-assign
    source.map(
      (item: { total_deposits: number }) => (summ += item.total_deposits)
    );
    return summ;
  };

  const calcHosted = (source: any) => {
    let summ = 0;
    // eslint-disable-next-line array-callback-return
    source.map((item: { manager: string }) => {
      if (item.manager !== "") summ += 1;
    });
    return summ;
  };

  return (
    <div className="table-wrapper">
      {/* <div className="table-name">Outliers</div> */}
      <div className="table-container">
        <div
          className="cards-wrapper"
          style={{ backgroundColor: "#fbfbfb" }}
          data-intro="Intro.js can highlight on elements"
        >
          {/* <Steps
    enabled ={enabled}
    steps={steps}
    initialStep={initialStep}
    onExit={onExit}
  

    onBeforeChange = {(nextStepIndex) => { if (nextStepIndex === 1) {const element: HTMLElement = document.querySelector('.anticon anticon-team ant-menu-item-icon') as HTMLElement;
    element.click(); console.log(nextStepIndex)}}}
  /> */}
          <Row gutter={16}>
            <Col span={8}>
              <Card
                headStyle={{
                  fontSize: "22px",
                  fontWeight: "600",
                  color: "#fff",
                }}
                className="card-users"
                id="card-users"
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
                headStyle={{
                  fontSize: "22px",
                  fontWeight: "600",
                  color: "#fff",
                }}
                className="card-deposit"
                id="card-deposit"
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
                headStyle={{
                  fontSize: "22px",
                  fontWeight: "600",
                  color: "#fff",
                }}
                className="card-hosted"
                id="card-hosted"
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
};

export default CardsContainer;
