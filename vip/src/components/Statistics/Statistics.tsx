// import { Column, Line } from "@ant-design/charts";
import { Line } from '@ant-design/plots';
import React from "react";
import { fakeKPIData } from "../../api/fakeKPIData";

interface StatisticsTypes {
  users: object[];
}

const Statistics: React.FC<StatisticsTypes> = ({ users }) => {
  const [data, setData] = React.useState<any>([]);



  React.useEffect(() => {
    const summ = users.reduce((acc: any, entry: any) => {
      const { user_id } = entry;
      const same = acc.find((element: { user_id: any }) => element.user_id === user_id);

      if (same !== undefined) {
        same.last_30_days_revenue += entry.last_30_days_revenue;
        same.last_purchase_date
        = entry.last_purchase_date
        ;
      } else acc.push(entry);

      return acc;
    }, []);
    console.log(summ);


    const dateToHours = summ.map((item: { last_purchase_date
      : string }) => ({
      ...item,
      last_purchase_date
: new Date(item.last_purchase_date
        ).getHours(),
    }));
    const sorted = dateToHours.sort((a: any, b: any) => a.last_purchase_date
    - b.last_purchase_date
    )
    
    // --- addition of arrays by equal property
    const res = Object.fromEntries(sorted.map((item: any) => [item.last_purchase_date
      , 0]));
    sorted.forEach((item: any) => {
      res[item.last_purchase_date
      ] += item.last_30_days_revenue;
    });
    const total: { last_purchase_date: string; last_30_days_revenue: any; }[] = []
    // eslint-disable-next-line array-callback-return
    Object.keys(res).map(key => total.push({
      last_purchase_date
: key,
last_30_days_revenue: res[key]
    }))

    // -----
    console.log(total);
    setData(fakeKPIData);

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
    xField: 'year',
    yField: 'value',
    seriesField: 'category',
    yAxis: {
      label: {
        // 数值格式化为千分位
        formatter: (v: any) => `${v}`.replace(/\d{1,3}(?=(\d{3})+$)/g, (s) => `${s},`),
      },
    },
    color: COLOR_PLATE_10,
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
};


  return <Line {...config} />;
};
export default Statistics;
