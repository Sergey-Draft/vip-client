import { Card, Col, Row } from "antd";
import React from "react";
import './Dashboard.scss';
import { useParams } from "react-router-dom";
import CountUp from 'react-countup';
import { DollarOutlined, PushpinOutlined, UserOutlined } from "@ant-design/icons";
import PersonalChart from "../../components/PersonalChart/PersonalChart";
import Statistics from "../../components/Statistics/Statistics";
import { fakeData } from "../../api/fakeData";

interface DashboardTypes {
  users: object[]
}

const Dashboard: React.FC<DashboardTypes> = ({users}) => {



  const params = useParams()
  console.log(params)
  const {id} = params



  return (
    <div>
    <h3>Card examples</h3>

    <div className="cards-wrapper" style={{backgroundColor: "#fbfbfb"}} >
    <Row gutter={16}>
      <Col span={8}>
        <Card headStyle={{fontSize: "22px", fontWeight: "600", color: "#fff" }} className="card-users" title="users online" bordered={false} hoverable >
          <div style={{display: "flex", justifyContent: "space-between", flexWrap: "nowrap", color: "#fff"}} >
          <UserOutlined style={{ fontSize: "30px" }} />
          <CountUp style={{fontSize: "22px", fontWeight: "600" }}  end={fakeData.length} />
          </div>

        </Card>
      </Col>
      <Col span={8}>
        <Card headStyle={{fontSize: "22px", fontWeight: "600", color: "#fff" }} className="card-deposit" title="todays deposit" bordered={false} hoverable>
          <div style={{display: "flex", justifyContent: "space-between", flexWrap: "nowrap", color: "#fff"}} >
          <DollarOutlined style={{ fontSize: "30px" }}/>
        <CountUp style={{fontSize: "22px", fontWeight: "600" }} end={900000}  suffix=" RUB"   duration={2.75}
  separator=" "/>
          </div>

        </Card>
      </Col>
      <Col span={8}>
        <Card headStyle={{fontSize: "22px", fontWeight: "600", color: "#fff" }} className="card-hosted"  title="hosted" bordered={false} hoverable>
          <div style={{display: "flex", justifyContent: "space-between", flexWrap: "nowrap", color: "#fff"}}>
          <PushpinOutlined style={{ fontSize: "30px" }} />
        <CountUp style={{fontSize: "22px", fontWeight: "600" }} end={90} duration={2.75}
  separator=" "/>
          </div>

        </Card>
      </Col>
    </Row>
  </div>

    <Statistics users = {users}  />
    {id? <PersonalChart users = {users} id={id}/>: null}
    
  </div>
  )

};

export default Dashboard;
