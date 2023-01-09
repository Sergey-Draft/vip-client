/* eslint-disable no-return-assign */
/* eslint-disable import/order */
import { Card, Col, Row } from "antd";
import React, { useEffect } from "react";
import "./Dashboard.scss";
import { useParams } from "react-router-dom";
import CountUp from "react-countup";
import {
  DollarOutlined,
  PushpinOutlined,
  UserOutlined,
} from "@ant-design/icons";
import PersonalChart from "../../components/PersonalChart/PersonalChart";
import Statistics from "../../components/Statistics/Statistics";
import { fakeData } from "../../api/fakeData";
import { useTypedSelector } from "../../hooks/useTypedSelector";
import { fetchEntities } from "../../redux/action-creators/entities";
import { useDispatch } from "react-redux";
import { AnyAction } from "redux";
import { ThunkDispatch } from "redux-thunk";
import { AppStateType } from "../../redux/store";
import Spinner from "../../components/Spinner/Spinner";
import { fetchPlayers } from "../../redux/action-creators/players";

const Dashboard: React.FC = () => {
  const dispatch: ThunkDispatch<AppStateType, never, AnyAction> = useDispatch();

  const params = useParams();
  console.log(params);
  const { id } = params;

  const { players, loading, error } = useTypedSelector(
    (state) => state.players
  );

  const calcYesterdayErnings = (source: any) => {
    let summ = 0;
    // eslint-disable-next-line no-return-assign
    source.map(
      (item: { yesterday_revenue: number }) => (summ += item.yesterday_revenue)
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

  useEffect(() => {
    dispatch(fetchEntities());
  }, []);
  React.useEffect(() => {
    dispatch(fetchPlayers());
  }, []);

  if (loading) return <Spinner />;

  return (
    <div>
      <h3>Card examples</h3>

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
                  end={players.length}
                />
              </div>
            </Card>
          </Col>
          <Col span={8}>
            <Card
              headStyle={{ fontSize: "22px", fontWeight: "600", color: "#fff" }}
              className="card-deposit"
              title="yesterdays deposit"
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

      <Statistics users={players} />
      {id ? <PersonalChart users={players} id={id} /> : null}
    </div>
  );
};

export default Dashboard;
