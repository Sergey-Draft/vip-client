/* eslint-disable consistent-return */
import React from "react";
import { Select, Table, Tag } from "antd";
import type { ColumnsType, TablePaginationConfig } from "antd/es/table";
// import type { FilterValue, SorterResult } from "antd/es/table/interface";
// import React, { useEffect, useState } from "react";

const Players: React.FC = () => {
  interface DataType {
    id: React.Key;
    username: string;
    email: string;
    address: {
      street: string;
      suite: string;
      city: string;
      zipcode: string;
      geo: {
        lat: string;
        lng: string;
      };
      phone: string;
      website: string;
    };
    company: {
      name: string;
      catchPhrase: string;
      bs: string;
    };
  }

  const handleChange = (value: string) => {
    console.log(`selected ${value}`);
  };

  const [data, setData] = React.useState<DataType[]>([]);

  React.useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((json) => {
        console.log(json);
        setData(json);
      });
  }, []);

  const columns: ColumnsType<DataType> = [
    {
      title: "ИД",
      dataIndex: "id",
      sorter: true,
      fixed: "left",
    },
    {
      title: "Имя",
      dataIndex: "username",
      render: (text: string) => <span key={text.length}>{text}</span>,
      // filters: [
      //   {
      //     text: "Минск",
      //     value: "Минск",
      //   },
      // ],
    },
    {
      title: "Email",
      dataIndex: "email",
    },

    // {
    //   title: "курс",
    //   dataIndex: "course",
    //   render: (course: string) =>
    //     // eslint-disable-next-line consistent-return
    //     // eslint-disable-next-line array-callback-return
    //     courseValues.map((item) => {
    //       if (item.value === course) return item.label;
    //     }),
    // },
    Table.EXPAND_COLUMN,
    {
      title: "Локация",
      dataIndex: "address",
      render: (address: any) => address.city,
    },
    {
      title: "Статус",
      dataIndex: "website",
      render: (website: string) => {
        const color = website.length % 2 ? "red" : "green";
        const status = website.length % 2 ? "Banned" : "Full accsess";
        return (
          <Tag color={color} key={website.length}>
            {status}
          </Tag>
        );
      },
    },
    {
      title: "select",
      render: (record) => (
        <Select
          defaultValue="lucy"
          style={{ width: 120 }}
          onChange={handleChange}
          options={[
            {
              value: 'jack',
              label: 'Jack',
            },
            {
              value: 'lucy',
              label: 'Lucy',
            },
          ]}
        />
      )
    },
  ];

  const onChange = (sorter: any) => {
    console.log("params", sorter);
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
    <Table
      rowSelection={{
        type: "checkbox",
        ...rowSelection,
      }}
      columns={columns}
      dataSource={data}
      expandable={{
        expandedRowRender: (record) => record.company.name,
        // rowExpandable: (record) => record.name !== 'Not Expandable',
      }}
      onChange={onChange}
      scroll={{ y: "70vh" }}
      rowKey="id"
      pagination={false}
      // bordered
      size="middle"
    />
  );
};

export default Players;
