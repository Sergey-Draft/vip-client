import { Line } from "@ant-design/charts";
import axios from "axios";
import React from "react";
import { data } from "./Groups";

interface StatisticsTypes {
  users : object[]
}

const Statistics: React.FC<StatisticsTypes> = ({users}) => {


  const [playersData, setData] = React.useState([])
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
    axios
      .get("https://acit.by/players")
      .then((json) => {

        const summ = json.data.reduce((acc: any, entry: any) => {
          const { id } = entry;
          const same = acc.find((element: { id: any }) => element.id === id);

          if (same !== undefined) {
            same.deposit += entry.deposit;
            same.date = entry.date;
          } else acc.push(entry);

          return acc;
        }, []);
        const dayschanged = summ.map((item: {date: string} )=> new Date(item.date).getDay().toString())
        setData(dayschanged);
        console.log(playersData)
      }
    
      )
  }, []);

  const config = {
    data,
    xField: "short_name",
    yField: "price_per_week",
    point: {
      size: 5,
      shape: "square",
    },
  };
  return (
    <>
      <h2>Statistics</h2>
      <Line {...config} />;
    </>
  );
};
export default Statistics;
