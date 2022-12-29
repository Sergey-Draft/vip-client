// import { Column, Line } from "@ant-design/charts";
import { Line } from '@ant-design/plots';
import { Divider, Spin } from 'antd';
import React from "react";
import { fakeKPIData } from "../../api/fakeKPIData";

interface StatisticsTypes {
  users: object[];
}

const Statistics: React.FC<StatisticsTypes> = ({ users }) => {
  const [data, setData] = React.useState<any>([]);
  const [loading, setLoading] = React.useState<boolean> (false)

  const token = localStorage.getItem("jwt")

  const asyncFetch = () => {
    setLoading(true)
    fetch('https://acit.by/api/v1/kpi_dashboard',  {
      method: "GET", // POST, PUT, DELETE, etc.
      headers: {
        "Authorization" : `Bearer ${token}`
      }, credentials: "include",})
      .then(response => response.json())
      .then((json) => {
        setLoading(false);
        const reversed = json.reverse();
        setData(reversed);
      })
      .catch((error) => {
        setLoading(false);
        console.log('fetch data failed', error);
      });
  };


  React.useEffect(() => {
    asyncFetch();
  }, []);




  const COLOR_PLATE_10 = [
    // '#5B8FF9',
    // '#5AD8A6',
    // '#5D7092',
    // '#F6BD16',
    // '#E8684A',
    '#6DC8EC',
    '#9270CA',
    '#FF9D4D',
    '#269A99',
    '#FF99C3',
  ];

  const config = {
    data,
    xField: 'date',
    yField: 'value',
    seriesField: 'category',
    yAxis: {
      // label: {
      //   formatter: (v: any) => `${v}`.replace(/\d{1,3}(?=(\d{3})+$)/g, (s) => `${s},`),
      // },
    },
    // color: COLOR_PLATE_10,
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
  'value': {type: 'log', min: 1, sale: "auto" },
},
};



  return <div > <Divider plain>all hosted players information</Divider> {loading? <Spin style={{width: "100%"}} /> :  <Line {...config}  /> } <Divider /></div> ;
};
export default Statistics;
