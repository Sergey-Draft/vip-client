/* eslint-disable import/order */
import { Card, Col, Row } from "antd";
import React from "react";
import "./Dashboard.scss";
import { useParams } from "react-router-dom";
import CountUp from "react-countup";
import {
  DollarOutlined,
  PushpinOutlined,
  UserOutlined,
} from "@ant-design/icons";
import PersonalChart from "../../components/PersonalChart/PersonalChart";
import { useTypedSelector } from "../../hooks/useTypedSelector";
import { useDispatch } from "react-redux";
import { AnyAction } from "redux";
import { ThunkDispatch } from "redux-thunk";
import { AppStateType } from "../../redux/store";
import Spinner from "../../components/Spinner/Spinner";
import { fetchPlayers } from "../../redux/action-creators/players";
import OutliersTable from "../../components/OutliersTable/OutliersTable";
import KPICommon from "../../components/KPICommon/KPICommon";
import CardsContainer from "../../components/Cards/Cards";

const Dashboard: React.FC = () => {
  const dispatch: ThunkDispatch<AppStateType, never, AnyAction> = useDispatch();

  const params = useParams();
  console.log(params);
  const { id } = params;

  const { players, loading, error } = useTypedSelector(
    (state) => state.players
  );

  React.useEffect(() => {
    dispatch(fetchPlayers());
  }, []);

  if (loading) return <Spinner />;

  return (
    <div>
      <KPICommon users={players} />
      {id ? <PersonalChart users={players} id={id} /> : null}

      <OutliersTable />

      <CardsContainer players={players} />
    </div>
    // <div>
    //   <CardsContainer players={players} />

    //   <OutliersTable />

    //   <KPICommon users={players} />
    //   {id ? <PersonalChart users={players} id={id} /> : null}
    // </div>
  );
};

export default Dashboard;
