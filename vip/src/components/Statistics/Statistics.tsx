// import { Column, Line } from "@ant-design/charts";
import { Line } from "@ant-design/plots";
import { Divider, Spin } from "antd";
import React from "react";
import { useDispatch } from "react-redux";
import { AnyAction } from "redux";
import { ThunkDispatch } from "redux-thunk";
import { fakeKPIData } from "../../api/fakeKPIData";
import { useTypedDispatch } from "../../hooks/useTypedDispatch";
import { useTypedSelector } from "../../hooks/useTypedSelector";
import { fetchKPICommon } from "../../redux/action-creators/KPICommon";
import { KPICommonReducer } from "../../redux/reducers/KPICommonReducer";
import { AppStateType } from "../../redux/store";

interface StatisticsTypes {
  users: object[];
}

const Statistics: React.FC<StatisticsTypes> = ({ users }) => {
  console.log('statistics')
  // const [data, setData] = React.useState<any>([]);
  // const [loading, setLoading] = React.useState<boolean>(false);

  const token = localStorage.getItem("jwt");

  // const asyncFetch = () => {
  //   setLoading(true);
  //   fetch("https://acit.by/api/v1/kpi_dashboard", {
  //     method: "GET", // POST, PUT, DELETE, etc.
  //     headers: {
  //       Authorization: `Bearer ${token}`,
  //     },
  //     credentials: "include",
  //   })
  //     .then((response) => response.json())
  //     .then((json) => {
  //       setLoading(false);
  //       const reversed = json.reverse();
  //       setData(reversed);
  //     })
  //     .catch((error) => {
  //       setLoading(false);
  //       console.log("fetch data failed", error);
  //     });
  // };

  const dispatch: ThunkDispatch<AppStateType, never, AnyAction> = useDispatch();

  const { KPIData: data, loading, error } = useTypedSelector((state) => state.KPICommon );
  // React.useEffect(() => {
  //   if(data.length === 0) {
  //     dispatch(fetchKPICommon());
  //     // const reversed = KPIData.reverse();
  //     console.log(data)
  //   }
  // }, []);


  React.useEffect(() => {
      dispatch(fetchKPICommon());
      // const reversed = KPIData.reverse();
      console.log(data)
  }, []);

  const COLOR_PLATE_10 = [
    // '#5B8FF9',
    // '#5AD8A6',
    // '#5D7092',
    // '#F6BD16',
    // '#E8684A',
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
    areaStyle: {
      fill: 'l(270) 0:#ffffff 0.5:#7ec2f3 1:#1890ff',
    },
    point: {
      size: 3,
      shape: 'diamond',
      style: {
        fill: 'white',
        stroke: '#2593fc',
        lineWidth: 2,
      },
    },
    columnStyle: {
      // radius: [20, 20, 20, 20],
      color: COLOR_PLATE_10,
      backgrondColor: "#F9F9F9",
      fill: 'red',
      fillOpacity: 0.5,
      stroke: 'black',
      lineWidth: 1,
      lineDash: [4,5],
      strokeOpacity: 0.2,
      shadowColor: 'black',
      shadowBlur: 10,
      shadowOffsetX: 5,
      shadowOffsetY: 5,
      cursor: 'pointer',
      opacity: "0.3"
    },
    style: {
      backgroundColor: "#F9F9F9",
      borderRadius: "5px",
      opacity: 0.9
    },

    // animation: {
    //   appear: {
    //     animation: 'path-in',
    //     duration: 5000,
    //   },
    //  }
    //  point: {
    //   shape: ( category: any ) => category === 'Средний чек' ? 'square' : 'circle',
    //   style: ( year: any ) => ({
    //       r: Number(year) % 4 ? 0 : 3, // 4 个数据示一个点标记
    //     }),
    // },
    meta: {
      value: { type: "log", min: 1, sale: "auto" },
    },
  };

  return (
    <div>
      {" "}
      <Divider plain>all hosted players information</Divider>{" "}
      {loading ? <Spin style={{ width: "100%" }} /> : <Line {...config} />}{" "}
      <Divider />
    </div>
  );
};
export default Statistics;

