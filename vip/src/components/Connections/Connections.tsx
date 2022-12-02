import React, { useState } from "react";
import Title from "antd/es/typography/Title";
import { Button, Table } from "antd";
import { ColumnsType } from "antd/es/table";

import "./Connections.scss";
import clickHouse from "../../assets/icons/clickhouse.svg";
import intercom from "../../assets/icons/intercom.svg";
import jivosite from "../../assets/icons/jivosite.webp";
import bigquery from "../../assets/icons/bigquery.svg";
import ModalClickHouse from "../ModalClickHouse/ModalClickHouse";

interface ListConnectionsType {
  id: string;
  database: string;
  name: string;
}

const listConnections = [
  {
    id: "1",
    database: "Clickhouse",
    name: "Main database",
  },
  {
    id: "2",
    database: "Jivosite",
    name: "xxx",
  },
  {
    id: "3",
    database: "Intercom",
    name: "yyy",
  },
];

const Connections = () => {
  const [isVisibleDatabase, setIsVisibleDatabase] = useState<boolean>(false);
  const [showModal, setShowModal] = useState(false);

  const columns: ColumnsType<ListConnectionsType> = [
    {
      title: "Name (database)",
      dataIndex: "name",
    },
    {
      title: "Connector type",
      dataIndex: "database",
    },
  ];

  const handleClick = () => {
    setIsVisibleDatabase(true);
  };

  const handleModalClick = () => {
    setShowModal(true);
  };

  return (
    <>
      <Title level={4}>List of connections</Title>
      <Table
        columns={columns}
        dataSource={listConnections}
        // onChange={onChange}
        scroll={{ y: "70vh" }}
        rowKey="id"
        pagination={false}
        // bordered
        size="middle"
      />
      {!isVisibleDatabase && (
        <div
          style={{
            marginTop: "20px",
            display: "flex",
            justifyContent: "flex-start",
            alignItems: "center",
          }}
        >
          <Title level={4} style={{ margin: "10px" }}>
            New connection
          </Title>
          <Button type="primary" onClick={handleClick}>
            Go
          </Button>
        </div>
      )}
      {isVisibleDatabase && (
        <>
          <div>
            <Title level={4} style={{ margin: "10px" }}>
              Select your database
            </Title>
            <Title level={5} style={{ margin: "10px" }}>
              Create new database connection. Find your database driver in the
              list below
            </Title>

            <button
              type="button"
              className="button__connections"
              onClick={handleModalClick}
            >
              <div style={{ width: "60px", height: "60px" }}>
                <img
                  src={clickHouse}
                  style={{ width: "100%" }}
                  alt="ClickHouse"
                />
              </div>
            </button>
            <button type="button" className="button__connections">
              <div
                style={{ width: "60px", height: "60px", marginLeft: "30px" }}
              >
                <img src={intercom} style={{ width: "100%" }} alt="Intercom" />
              </div>
            </button>
            <button type="button" className="button__connections">
              <div
                style={{ width: "60px", height: "60px", marginLeft: "30px" }}
              >
                <img src={jivosite} style={{ width: "100%" }} alt="Jivosite" />
              </div>
            </button>
            <button type="button" className="button__connections">
              <div
                style={{ width: "60px", height: "60px", marginLeft: "30px" }}
              >
                <img src={bigquery} style={{ width: "100%" }} alt="Jivosite" />
              </div>
            </button>
          </div>
          {showModal && <ModalClickHouse />}
        </>
      )}
    </>
  );
};

export default Connections;
