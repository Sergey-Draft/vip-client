/* eslint-disable consistent-return */
import React from "react";
import { FormInstance, Select, Table, Tag } from "antd";
import type { ColumnsType, TableProps } from "antd/es/table";
import axios from "axios";
import Input from "antd/es/input/Input";
import { EditOutlined } from "@ant-design/icons";
import Modal from "antd/es/modal/Modal";
// import type { FilterValue, SorterResult } from "antd/es/table/interface";
// import React, { useEffect, useState } from "react";

const Players: React.FC = () => {
  interface DataType {
    status: string;
    id: React.Key;
    date: string;
    deposit: number;
  }

  const fakeData = [
    { date: "2022-11-24 09:11:29.445", id: 4443762, deposit: 275.0 },
    { date: "2022-11-24 14:03:08.178", id: 4260950, deposit: 50.0 },
    { date: "2022-11-24 10:10:27.439", id: 1075670, deposit: 250.0 },
    { date: "2022-11-24 10:17:16.654", id: 1075670, deposit: 250.0 },
    { date: "2022-11-24 10:18:38.905", id: 1075670, deposit: 250.0 },
    { date: "2022-11-24 10:43:05.144", id: 4435267, deposit: 38.0 },
    { date: "2022-11-24 10:53:29.966", id: 4435267, deposit: 85.0 },
    { date: "2022-11-24 11:03:47.683", id: 4435267, deposit: 100.0 },
    { date: "2022-11-24 12:56:10.325", id: 4449139, deposit: 110.0 },
    { date: "2022-11-24 08:47:08.383", id: 4393020, deposit: 34.0 },
    { date: "2022-11-24 14:48:44.039", id: 3528201, deposit: 173.0 },
    { date: "2022-11-24 14:53:28.058", id: 3528201, deposit: 100.0 },
    { date: "2022-11-24 17:49:37.965", id: 3115634, deposit: 750.0 },
    { date: "2022-11-24 15:31:29.703", id: 3544468, deposit: 90.0 },
    { date: "2022-11-24 07:52:56.395", id: 1489166, deposit: 400.0 },
    { date: "2022-11-24 10:58:46.819", id: 1757623, deposit: 250.0 },
    { date: "2022-11-24 08:09:50.739", id: 4448964, deposit: 100.0 },
    { date: "2022-11-24 08:13:09.788", id: 4448964, deposit: 100.0 },
    { date: "2022-11-24 15:17:30.864", id: 922564, deposit: 1500.0 },
    { date: "2022-11-24 07:44:07.689", id: 278551, deposit: 300.0 },
    { date: "2022-11-24 12:49:34.873", id: 1496651, deposit: 80.0 },
    { date: "2022-11-24 12:54:35.919", id: 1496651, deposit: 100.0 },
    { date: "2022-11-24 13:18:20.249", id: 1496651, deposit: 70.0 },
    { date: "2022-11-24 13:39:57.527", id: 2516549, deposit: 74.0 },
    { date: "2022-11-24 16:11:35.828", id: 4428587, deposit: 300.0 },
    { date: "2022-11-24 10:30:29.738", id: 4426231, deposit: 300.0 },
    { date: "2022-11-24 10:34:48.802", id: 4426231, deposit: 400.0 },
    { date: "2022-11-24 10:47:26.181", id: 4426231, deposit: 600.0 },
    { date: "2022-11-24 10:59:59.432", id: 4426231, deposit: 500.0 },
    { date: "2022-11-24 11:12:02.309", id: 4426231, deposit: 25.0 },
    { date: "2022-11-24 16:13:36.028", id: 4432409, deposit: 50.0 },
    { date: "2022-11-24 11:38:04.299", id: 4388691, deposit: 36.0 },
    { date: "2022-11-24 14:55:28.736", id: 1167818, deposit: 250.0 },
    { date: "2022-11-24 16:05:19.051", id: 1167818, deposit: 371.0 },
    { date: "2022-11-24 13:36:50.003", id: 4362438, deposit: 62.0 },
    { date: "2022-11-24 16:18:45.685", id: 4362438, deposit: 50.0 },
    { date: "2022-11-24 16:37:14.482", id: 4420720, deposit: 500.0 },
    { date: "2022-11-24 08:10:50.674", id: 619747, deposit: 250.0 },
    { date: "2022-11-24 14:20:46.672", id: 660703, deposit: 100.0 },
    { date: "2022-11-24 09:07:05.654", id: 4421584, deposit: 1000.0 },
    { date: "2022-11-24 09:39:37.802", id: 4421584, deposit: 1000.0 },
    { date: "2022-11-24 09:31:12.902", id: 4310782, deposit: 400.0 },
    { date: "2022-11-24 09:37:41.745", id: 4310782, deposit: 600.0 },
    { date: "2022-11-24 15:01:44.984", id: 4251036, deposit: 150.0 },
    { date: "2022-11-24 17:38:27.571", id: 1938153, deposit: 150.0 },
    { date: "2022-11-24 15:22:16.775", id: 3699848, deposit: 320.0 },
    { date: "2022-11-24 12:45:48.969", id: 4102451, deposit: 100.0 },
    { date: "2022-11-24 08:43:56.281", id: 4419779, deposit: 2000.0 },
    { date: "2022-11-24 13:54:59.568", id: 4448668, deposit: 158.0 },
    { date: "2022-11-24 07:30:18.992", id: 4242662, deposit: 30.0 },
    { date: "2022-11-24 08:24:04.317", id: 4436795, deposit: 130.0 },
    { date: "2022-11-24 17:58:09.178", id: 4449436, deposit: 445.0 },
    { date: "2022-11-24 18:01:02.158", id: 4449436, deposit: 25.0 },
    { date: "2022-11-24 16:08:22.450", id: 1299284, deposit: 100.0 },
    { date: "2022-11-24 16:10:42.550", id: 1299284, deposit: 50.0 },
    { date: "2022-11-24 12:55:20.567", id: 4449137, deposit: 100.0 },
    { date: "2022-11-24 13:06:26.899", id: 4449137, deposit: 60.0 },
    { date: "2022-11-24 13:18:03.851", id: 4449137, deposit: 72.0 },
    { date: "2022-11-24 16:49:50.659", id: 4439987, deposit: 750.0 },
    { date: "2022-11-24 10:07:21.070", id: 4449031, deposit: 40.0 },
    { date: "2022-11-24 13:32:33.612", id: 4449031, deposit: 100.0 },
    { date: "2022-11-24 14:25:41.704", id: 4449031, deposit: 70.0 },
    { date: "2022-11-24 14:31:56.583", id: 4449031, deposit: 37.0 },
    { date: "2022-11-24 17:13:37.039", id: 4449031, deposit: 25.0 },
    { date: "2022-11-24 11:24:08.579", id: 4366157, deposit: 50.0 },
    { date: "2022-11-24 09:42:32.318", id: 4449019, deposit: 50.0 },
    { date: "2022-11-24 14:50:59.604", id: 4449019, deposit: 46.0 },
    { date: "2022-11-24 14:55:40.283", id: 4449019, deposit: 20.0 },
    { date: "2022-11-24 14:59:15.382", id: 4449019, deposit: 110.0 },
    { date: "2022-11-24 17:08:36.364", id: 746810, deposit: 1500.0 },
    { date: "2022-11-24 16:57:13.896", id: 4337808, deposit: 40.0 },
    { date: "2022-11-24 12:43:31.171", id: 4433409, deposit: 100.0 },
    { date: "2022-11-24 16:40:07.731", id: 4030561, deposit: 500.0 },
    { date: "2022-11-24 15:03:11.201", id: 3976558, deposit: 280.0 },
    { date: "2022-11-24 15:12:22.348", id: 3976558, deposit: 9.0 },
    { date: "2022-11-24 11:55:17.900", id: 3527077, deposit: 445.0 },
    { date: "2022-11-24 15:06:41.080", id: 1140804, deposit: 150.0 },
    { date: "2022-11-24 16:18:09.547", id: 3917856, deposit: 50.0 },
    { date: "2022-11-24 17:41:55.081", id: 3917856, deposit: 10.0 },
    { date: "2022-11-24 18:04:21.056", id: 3917856, deposit: 10.0 },
    { date: "2022-11-24 15:37:46.854", id: 3224740, deposit: 100.0 },
    { date: "2022-11-24 13:39:59.676", id: 3850596, deposit: 3000.0 },
    { date: "2022-11-24 10:13:27.500", id: 726261, deposit: 1000.0 },
    { date: "2022-11-24 14:55:14.883", id: 4449164, deposit: 258.0 },
    { date: "2022-11-24 12:21:06.064", id: 4377278, deposit: 388.0 },
    { date: "2022-11-24 16:44:53.346", id: 3318561, deposit: 200.0 },
    { date: "2022-11-24 16:28:51.437", id: 4429419, deposit: 100.0 },
    { date: "2022-11-24 11:29:48.985", id: 4449082, deposit: 400.0 },
    { date: "2022-11-24 11:49:07.987", id: 4449082, deposit: 800.0 },
    { date: "2022-11-24 16:03:12.444", id: 4449294, deposit: 100.0 },
    { date: "2022-11-24 17:42:10.998", id: 1854711, deposit: 394.13 },
    { date: "2022-11-24 18:03:17.729", id: 1854711, deposit: 533.27 },
    { date: "2022-11-24 16:14:46.492", id: 4100213, deposit: 600.0 },
    { date: "2022-11-24 17:05:27.719", id: 4100213, deposit: 200.0 },
    { date: "2022-11-24 17:49:56.776", id: 2209852, deposit: 111.0 },
    { date: "2022-11-24 15:26:21.332", id: 760251, deposit: 19.0 },
    { date: "2022-11-24 15:30:36.249", id: 760251, deposit: 10.0 },
    { date: "2022-11-24 14:22:20.847", id: 3333018, deposit: 213.0 },
    { date: "2022-11-24 09:25:54.295", id: 2396709, deposit: 750.0 },
    { date: "2022-11-24 10:29:40.576", id: 2396709, deposit: 280.0 },
    { date: "2022-11-24 10:42:51.547", id: 2396709, deposit: 1500.0 },
    { date: "2022-11-24 15:58:35.185", id: 1139127, deposit: 1000.0 },
    { date: "2022-11-24 08:39:08.257", id: 4447389, deposit: 200.0 },
    { date: "2022-11-24 08:48:28.478", id: 4447389, deposit: 50.0 },
    { date: "2022-11-24 12:37:47.501", id: 4072229, deposit: 350.0 },
    { date: "2022-11-24 09:58:40.326", id: 3617640, deposit: 7500.0 },
    { date: "2022-11-24 20:24:29.662", id: 4449625, deposit: 200.0 },
    { date: "2022-11-24 20:27:18.958", id: 4449625, deposit: 50.0 },
    { date: "2022-11-24 22:23:54.535", id: 1547325, deposit: 50.0 },
    { date: "2022-11-24 18:35:12.888", id: 3115634, deposit: 750.0 },
    { date: "2022-11-24 20:24:01.447", id: 1400013, deposit: 100.0 },
    { date: "2022-11-24 23:38:13.738", id: 714241, deposit: 391.0 },
    { date: "2022-11-24 18:23:44.750", id: 278551, deposit: 400.0 },
    { date: "2022-11-24 19:35:19.016", id: 4447865, deposit: 30.0 },
    { date: "2022-11-24 21:32:01.308", id: 4226969, deposit: 60.0 },
    { date: "2022-11-24 20:03:20.392", id: 4290530, deposit: 300.0 },
    { date: "2022-11-24 22:51:18.787", id: 4088959, deposit: 150.0 },
    { date: "2022-11-24 22:57:39.322", id: 4088959, deposit: 25.0 },
    { date: "2022-11-24 18:43:29.141", id: 4449487, deposit: 100.0 },
    { date: "2022-11-24 19:36:31.124", id: 4442024, deposit: 43.0 },
    { date: "2022-11-24 20:43:24.880", id: 835729, deposit: 41.0 },
    { date: "2022-11-24 20:48:19.059", id: 835729, deposit: 200.0 },
    { date: "2022-11-24 21:26:21.030", id: 4449665, deposit: 500.0 },
    { date: "2022-11-24 18:18:43.947", id: 3699848, deposit: 310.0 },
    { date: "2022-11-24 18:48:23.727", id: 4410928, deposit: 43.0 },
    { date: "2022-11-24 20:06:19.145", id: 109124, deposit: 250.0 },
    { date: "2022-11-24 18:58:22.999", id: 4439987, deposit: 750.0 },
    { date: "2022-11-24 19:25:33.204", id: 4439987, deposit: 1500.0 },
    { date: "2022-11-24 19:53:55.909", id: 4443051, deposit: 250.0 },
    { date: "2022-11-24 19:16:16.823", id: 4449031, deposit: 47.0 },
    { date: "2022-11-24 19:17:23.584", id: 4449031, deposit: 25.0 },
    { date: "2022-11-24 19:29:16.118", id: 4166150, deposit: 100.0 },
    { date: "2022-11-24 19:16:31.986", id: 922205, deposit: 200.0 },
    { date: "2022-11-24 19:17:37.833", id: 922205, deposit: 50.0 },
    { date: "2022-11-24 20:21:28.373", id: 1505772, deposit: 370.0 },
    { date: "2022-11-24 20:32:21.543", id: 1564660, deposit: 2000.0 },
    { date: "2022-11-24 20:43:33.283", id: 1564660, deposit: 100.0 },
    {
      date: "2022-11-24 18:41:11.392",
      id: 4239232,
      deposit: 3646.6800000000003,
    },
    { date: "2022-11-24 21:33:02.672", id: 1854711, deposit: 613.59 },
    { date: "2022-11-24 21:34:45.012", id: 3388252, deposit: 150.0 },
    { date: "2022-11-24 23:28:12.723", id: 4428819, deposit: 450.0 },
    { date: "2022-11-24 18:54:54.693", id: 4448548, deposit: 41.0 },
    { date: "2022-11-24 19:51:35.203", id: 4433303, deposit: 50.0 },
    { date: "2022-11-24 18:41:36.855", id: 4020046, deposit: 500.0 },
    { date: "2022-11-24 19:16:33.355", id: 4020046, deposit: 150.0 },
    { date: "2022-11-24 21:29:50.953", id: 4370728, deposit: 50.0 },
    { date: "2022-11-24 18:36:45.714", id: 51203, deposit: 250.0 },
    { date: "2022-11-24 18:42:26.589", id: 2341799, deposit: 255.0 },
    { date: "2022-11-24 23:18:49.317", id: 3956343, deposit: 20.0 },
    { date: "2022-11-24 19:31:21.025", id: 3277736, deposit: 300.0 },
    { date: "2022-11-24 21:51:33.666", id: 3999201, deposit: 1000.0 },
    { date: "2022-11-24 21:40:40.904", id: 2149772, deposit: 150.0 },
    { date: "2022-11-24 21:53:13.604", id: 2149772, deposit: 127.0 },
    { date: "2022-11-24 21:43:37.667", id: 3714099, deposit: 1519.19 },
    { date: "2022-11-24 22:04:58.131", id: 3714099, deposit: 395.29 },
    {
      date: "2022-11-24 22:20:05.696",
      id: 3714099,
      deposit: 530.4300000000001,
    },
    { date: "2022-11-24 22:28:25.161", id: 3714099, deposit: 256.0 },
    { date: "2022-11-24 21:28:37.119", id: 4257691, deposit: 90.0 },
    { date: "2022-11-24 21:37:52.320", id: 4257691, deposit: 25.0 },
    { date: "2022-11-24 20:40:14.147", id: 952771, deposit: 100.0 },
    { date: "2022-11-24 20:50:51.775", id: 952771, deposit: 80.0 },
    { date: "2022-11-24 19:59:36.398", id: 4449142, deposit: 100.0 },
    { date: "2022-11-24 20:03:30.691", id: 4449142, deposit: 412.0 },
    { date: "2022-11-24 20:16:10.804", id: 4449142, deposit: 25.0 },
    { date: "2022-11-24 20:32:39.926", id: 4449142, deposit: 288.0 },
    { date: "2022-11-24 20:03:03.498", id: 4435430, deposit: 200.0 },
    { date: "2022-11-24 18:19:31.314", id: 4449452, deposit: 300.0 },
    { date: "2022-11-24 19:23:47.892", id: 4449452, deposit: 400.0 },
    {
      date: "2022-11-24 22:12:35.684",
      id: 4449685,
      deposit: 130.79999999999998,
    },
    { date: "2022-11-24 18:50:13.157", id: 4346294, deposit: 1500.0 },
  ];

  const [managerName, setManager] = React.useState("");
  const [editingPlayer, setEdititngPlayer] = React.useState<DataType>(
    {} as DataType
  );

  const handleChange = (value: string) => {
    console.log(`selected ${value}`);
    setManager(value);
  };

  const [tableData, setTableData] = React.useState<DataType[]>([]);
  const [incomingData, setIncomingData] = React.useState<DataType[]>([]);
  const [tableLoading, setLoading] = React.useState<boolean>(false);
  const [isEditing, setIsEditing] = React.useState<boolean>(false);

  const [value, setValue] = React.useState(null as unknown as number);

  const onEditManager = (record: DataType) => {
    console.log(record);
    setIsEditing(true);
    setEdititngPlayer(record);
  };

  const FilterByNameInput = (
    <Input
      placeholder="Search"
      value={value}
      onChange={(e) => {
        const currValue = e.target.value as unknown as number;
        console.log(e.target.value);
        setValue(currValue);
        const copyData = [...incomingData];
        console.log(incomingData);
        const filteredData = copyData.filter(
          (entry) => entry.deposit > currValue
        );
        setTableData(filteredData);
      }}
    />
  );

  React.useEffect(() => {
    // fetch("https://jsonplaceholder.typicode.com/users")
    //   .then((response) => response.json())
    //   .then((json) => {
    //     console.log(json);
    //     setData(json);
    //   });
    setLoading(true);
    axios
      .post(
        "https://acit.by/players",
        JSON.stringify({
          jsonrpc: "2.0",
          id: 2,
          method: "players",
          params: {},
        })
      )
      .then((json) => {
        console.log(json);

        const summ = (json.data.result || fakeData).reduce(
          (acc: any, entry: any) => {
            const { id } = entry;
            const same = acc.find((element: { id: any }) => element.id === id);

            if (same !== undefined) {
              same.deposit += entry.deposit;
              same.date = entry.date;
            } else acc.push(entry);

            return acc;
          },
          []
        );
        setTableData(summ);
        setIncomingData(summ);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        const summ = fakeData.reduce((acc: any, entry: any) => {
          const { id } = entry;
          const same = acc.find((element: { id: any }) => element.id === id);

          if (same !== undefined) {
            same.deposit += entry.deposit;
            same.date = entry.date;
          } else acc.push(entry);

          return acc;
        }, []);
        setTableData(summ);
        setIncomingData(summ);
        setLoading(false);
      });
  }, []);

  const columns: ColumnsType<DataType> = [
    {
      title: "ID",
      dataIndex: "id",
      sorter: true,
      fixed: "left",
    },
    {
      title: "Replenishment date",
      dataIndex: "date",
    },
    {
      title: "Deposit",
      width: "fit-content",
      dataIndex: "deposit",
      sorter: (a, b) => a.deposit - b.deposit,
      defaultSortOrder: "descend",
      // sortDirections: ["descend"],
      filters: [
        {
          text: "1000",
          value: 1000,
        },
        {
          text: "3000",
          value: 3000,
        },
      ],
      onFilter: (values, record) => record.deposit > values,
      filterSearch: true,
    },
    {
      title: FilterByNameInput,
      dataIndex: "id",
      key: "1",
    },
    {
      title: "manager",
      render: (record) => {
        if (record.status) return <Tag>{record.status}</Tag>;
        return <Tag>none</Tag>;
      },
    },
    {
      title: "actions",
      render: (record) => (
        <EditOutlined
          onClick={() => {
            onEditManager(record);
          }}
        />
      ),
    },
    // {
    //   title: "Имя",
    //   dataIndex: "username",
    //   render: (text: string) => <span key={text.length}>{text}</span>,
    // },
    // {
    //   title: "Email",
    //   dataIndex: "email",
    // },
    // Table.EXPAND_COLUMN,
    // {
    //   title: "Локация",
    //   dataIndex: "address",
    //   render: (address) => address.city,
    // },
    // {
    //   title: "Статус",
    //   dataIndex: "website",
    //   render: (website: string) => {
    //     const color = website.length % 2 ? "red" : "green";
    //     const status = website.length % 2 ? "Banned" : "Full accsess";
    //     return (
    //       <Tag color={color} key={website.length}>
    //         {status}
    //       </Tag>
    //     );
    //   },
    // },
    // {
    //   title: "select",
    //   render: () => (
    //     <Select
    //       defaultValue="lucy"
    //       style={{ width: 120 }}
    //       onChange={handleChange}
    //       options={[
    //         {
    //           value: "jack",
    //           label: "Jack",
    //         },
    //         {
    //           value: "lucy",
    //           label: "Lucy",
    //         },
    //       ]}
    //     />
    //   ),
    // },
  ];

  const onChange: TableProps<DataType>["onChange"] = (
    pagination,
    filters,
    sorter,
    extra
  ) => {
    console.log("params", pagination, filters, sorter, extra);
  };

  // rowSelection object indicates the need for row selection
  const rowSelection = {
    onChange: (selectedRowKeys: React.Key[], selectedRows: DataType[]) => {
      console.log(
        `selectedRowKeys: ${selectedRowKeys}`,
        "selectedRows: ",
        selectedRows
      );
    },
    // getCheckboxProps: (record: DataType) => ({
    //   disabled: record.course === "Disabled User",
    //   name: record.course,
    // }),
  };

  return (
    <>
      <Table
        rowSelection={{
          type: "checkbox",
          ...rowSelection,
        }}
        columns={columns}
        dataSource={tableData}
        // expandable={{
        //   expandedRowRender: (record) => record.company.name,
        //   // rowExpandable: (record) => record.name !== 'Not Expandable',
        // }}
        loading={tableLoading}
        onChange={onChange}
        scroll={{ y: "70vh" }}
        rowKey="id"
        // pagination={false}
        // bordered
        size="middle"
      />
      <Modal
        title="Edit Player Manager"
        visible={isEditing}
        okText="Save"
        onCancel={() => {
          setIsEditing(false);
        }}
        onOk={() => {
          setTableData((pre: any) =>
            pre.map((student: DataType) => {
              if (student.id === editingPlayer.id) {
                console.log(editingPlayer);
                // eslint-disable-next-line @typescript-eslint/no-unused-expressions
                // eslint-disable-next-line no-param-reassign
                student.status = managerName;
                console.log(student);
              }
              return student;
            })
          );
          setIsEditing(false);
        }}
      >
        <Select
          defaultValue="lucy"
          style={{ width: 120 }}
          value={managerName}
          onChange={handleChange}
          options={[
            {
              value: "jack",
              label: "Jack",
            },
            {
              value: "lucy",
              label: "Lucy",
            },
          ]}
        />
      </Modal>
    </>
  );
};

export default Players;
