// import { Column, Line } from "@ant-design/charts";
import { Line } from '@ant-design/plots';
import { Spin } from 'antd';
import React from "react";

// interface PersonalKPITypes {
// }

 const PersonalKPI:React.FC = () => {
  const [data, setData] = React.useState<any>('');
  const [loading, setLoading] = React.useState(false)

  const token = localStorage.getItem("jwt")

  const asyncFetch = React.useCallback(() => {
    if(data.length === 0) {
      setLoading(true)
      fetch('https://acit.by/api/v1/kpi',  {
        method: "GET", // POST, PUT, DELETE, etc.
        headers: {
          "Authorization" : `Bearer ${token}`
        }, credentials: "include"})
        .then((response) => response.json())
        .then((json) =>   {
          setLoading(false);
          const reversed = json.reverse();
          setData(reversed);
        })
        .catch((error) => {
          console.log('fetch data failed', error);
          setLoading(false);
        });
    }

},[])

 

  // const asyncFetch = () => {
  //   setLoading(true)
  //   fetch('https://acit.by/api/v1/kpi',  {
  //     method: "GET", // POST, PUT, DELETE, etc.
  //     headers: {
  //       "Authorization" : `Bearer ${token}`
  //     }, credentials: "include"})
  //     .then((response) => response.json())
  //     .then((json) =>   {
  //       setLoading(false);
  //       const reversed = json.reverse();
  //       setData(reversed);
  //     })
  //     .catch((error) => {
  //       console.log('fetch data failed', error);
  //       setLoading(false);
  //     });
  // };


  React.useEffect(() => {
    asyncFetch()
  }, [asyncFetch]);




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
    // yAxis: {
    //   label: {
    //     formatter: (v: any) => `${v}`.replace(/\d{1,3}(?=(\d{3})+$)/g, (s) => `${s},`),
    //   },
      
    // },
    
    color: COLOR_PLATE_10,
  //   animation: {
  //     appear: {
  //       animation: 'path-in',
  //       duration: 5000,
  //     },
  // },

    point: {
      // size: 3,
      shape: 'circle',
      // style: {
      //   fill: 'white',
      //   stroke: '#2593fc',
      //   lineWidth: 2,
      // },
    },
//  point: {
//   shape: ( category: any ) => category === 'Средний чек' ? 'square' : 'circle',
//   style: ( year: any ) => ({
//       r: Number(year) % 4 ? 0 : 3,
//     }),
// },
meta: {
  'value': {type: 'log', min: 1, sale: "auto" },
},
};


  return loading? <div><Spin style={{width: "100%"}} /> </div> : <Line {...config}  onReady={(chart) => console.log("chart", chart)} />;
};

const PersonalKPI2 = React.memo(PersonalKPI) 
export default PersonalKPI2;
