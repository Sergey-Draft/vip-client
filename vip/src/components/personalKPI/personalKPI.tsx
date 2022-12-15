// import { Column, Line } from "@ant-design/charts";
import { Line } from '@ant-design/plots';
import { Spin } from 'antd';
import { time } from 'console';
import React from "react";
import Spinner from '../Spinner/Spinner';

// interface PersonalKPITypes {
// }

const PersonalKPI:React.FC = () => {
  const [data, setData] = React.useState<any>('');
  const [loading, setLoading] = React.useState(false)

  const token = localStorage.getItem("jwt")

  const asyncFetch = () => {
    setLoading(true)
    fetch('https://acit.by/api/v1/kpi',  {
      method: "GET", // POST, PUT, DELETE, etc.
      headers: {
        "Authorization" : `Bearer ${token}`
      }, credentials: "include"})
      .then((response) => response.json())
      .then((json) =>   {
        setLoading(false);
        setData(json)
      })
      .catch((error) => {
        console.log('fetch data failed', error);
        setLoading(false);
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
      meta: {
        'value': {type: 'log'}
      },
    yAxis: {
      label: {
        formatter: (v: any) => `${v}`.replace(/\d{1,3}(?=(\d{3})+$)/g, (s) => `${s},`),
        // formatter: (v: any) => Math.log(v) / Math.log(10)
      },
      
    },
    
    color: COLOR_PLATE_10,
    // animation: {
    //   appear: {
    //     animation: 'path-in',
    //     duration: 5000,
    //   },
 //  }
 point: {
  shape: ( category: any ) => category === 'Средний чек' ? 'square' : 'circle',
  style: ( year: any ) => ({
      r: Number(year) % 4 ? 0 : 3,
    }),
},
};


  return loading? <div><Spin style={{width: "100%"}} /> </div> : <Line {...config} isStack />;
};
export default PersonalKPI;
