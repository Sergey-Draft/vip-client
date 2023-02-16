// import { Column, Line } from "@ant-design/charts";
import { Line } from "@ant-design/plots";
import { Divider, Spin } from "antd";
import React from "react";
import { useDispatch } from "react-redux";
import { AnyAction } from "redux";
import { ThunkDispatch } from "redux-thunk";
import { useTypedSelector } from "../../hooks/useTypedSelector";
import { fetchKPICommon } from "../../redux/action-creators/KPICommon";
import { AppStateType } from "../../redux/store";

interface StatisticsTypes {
  users: object[];
}

const KPICommon: React.FC<StatisticsTypes> = ({ users }) => {
  const dispatch: ThunkDispatch<AppStateType, never, AnyAction> = useDispatch();
  const {
    KPIData: data,
    loading,
    error,
  } = useTypedSelector((state) => state.KPICommon);

  React.useEffect(() => {
    dispatch(fetchKPICommon());
    console.log(data);
  }, []);

  const COLOR_PLATE_10 = [
    "#5B8FF9",
    "#5AD8A6",
    "#5D7092",
    "#F6BD16",
    "#E8684A",
    "#6DC8EC",
    "#9270CA",
    "#FF9D4D",
    "#269A99",
    "#FF99C3",
  ];

  const config = {
    data,
    xField: "date",
    yField: "value",
    seriesField: "category",
    yAxis: {
      // label: {
      //   formatter: (v: any) => `${v}`.replace(/\d{1,3}(?=(\d{3})+$)/g, (s) => `${s},`),
      // },
    },
    xAxis: {
      label: {
        rotate: 30,
        offset: 35,
        style: {
          fontSize: 14,
        },
      },
    },
    point: {
      shape: "circle",
      style: {
        lineWidth: 2,
      },
    },
    columnStyle: {
      color: COLOR_PLATE_10,
    },
    style: {
      backgroundColor: "#F9F9F9",
      borderRadius: "5px",
      opacity: 0.9,
    },
    meta: {
      value: { type: "log", min: 1, sale: "auto" },
    },
  };

  return (
    <div>
      {" "}
      <div className="table-wrapper">
        <div className="table-name">Daily KPI</div>
        <div className="table-container">
          {loading ? <Spin style={{ width: "100%" }} /> : <Line {...config} />}{" "}
        </div>
      </div>
    </div>
  );
};
export default KPICommon;
