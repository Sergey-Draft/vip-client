import { Bar, Column, Line } from "@ant-design/charts";
import axios from "axios";
import React from "react";
import { fakeData } from "../../api/fakeData";
import { data } from "../Groups";

interface PersonalChartTypes {
  users: any[];
  id: any;
}

const PersonalChart: React.FC<PersonalChartTypes> = ({ users, id: playerId }) => {
  const [playersData, setData] = React.useState<any>([]);
  // const data = [
  //   { year: '1991', value: 3 },
  //   { year: '1992', value: 4 },
  //   { year: '1993', value: 3.5 },
  //   { year: '1994', value: 5 },
  //   { year: '1995', value: 4.9 },
  //   { year: '1996', value: 6 },
  //   { year: '1997', value: 7 },
  //   { year: '1998', value: 9 },
  //   { year: '1999', value: 13 },
  // ];

  

  React.useEffect(() => {
    // const summ = fakeData.reduce((acc: any, entry: any) => {
    //   const { id } = entry;
    //   const same = acc.find((element: { id: any }) => element.id === id);

    //   if (same !== undefined) {
    //     same.deposit += entry.deposit;
    //     same.date = entry.date;
    //   } else acc.push(entry);

    //   return acc;
    // }, []);
    // eslint-disable-next-line eqeqeq
    const summ = users.filter(item => item.user_id == playerId)
    console.log(summ);


    const dateToHours = summ.map((item: { last_purchase_date: string }) => ({
      ...item,
      last_purchase_date: new Date(item.last_purchase_date).getHours(),
    }));
    const sorted = dateToHours.sort((a: any, b: any) => a.last_purchase_date - b.last_purchase_date)

    console.log("sorted", sorted)
    
    // // --- addition of arrays by equal property
    // const res = Object.fromEntries(sorted.map((item: any) => [item.date, 0]));
    // sorted.forEach((item: any) => {
    //   res[item.date] += item.deposit;
    // });
    // const total: { date: string; deposit: any; }[] = []
    // // eslint-disable-next-line array-callback-return
    // Object.keys(res).map(key => total.push({
    //   date: key,
    //   deposit: res[key]
    // }))

    // -----
    console.log(sorted);
    setData(summ);

  }, []);

  const config = {
    data: playersData,
    xField: "last_purchase_date",
    yField: "last_30_days_revenue",


    // label: {
    //   style: {
    //     fill: '#FFFFFF',
    //     opacity: 0.6,
    //   },
    // },

  };
  return (
    <>
      <h2>Statistics</h2>
      <Column {...config} />;
    </>
  );
};
export default PersonalChart;
