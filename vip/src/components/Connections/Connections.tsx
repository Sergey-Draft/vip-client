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
import ButtonIcon from "../Button/Button";

interface ListConnectionsType {
  id: string;
  database: string;
  name: string;
  icon: any;
}

const listConnections = [
  {
    id: "1",
    database: "Clickhouse",
    name: "Main database",
    icon: clickHouse,
  },
  {
    id: "2",
    database: "Bigquery",
    name: "xxx",
    icon: bigquery,
  },
  {
    id: "3",
    database: "Jivosite",
    name: "yyy",
    icon: jivosite,
  },
  {
    id: "4",
    database: "Intercom",
    name: "yyy",
    icon: intercom,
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

            <ButtonIcon
              onClick={handleModalClick}
              className="button__connections"
            >
              <div
                style={{
                  width: "60px",
                  height: "60px",
                  display: "flex",
                }}
              >
                {listConnections.map((item) => (
                  <img
                    key={item.id}
                    src={item.icon}
                    style={{ width: "100%", marginLeft: "20px" }}
                    alt={item.database}
                  />
                ))}
              </div>
            </ButtonIcon>
          </div>
          {showModal && <ModalClickHouse />}
        </>
      )}
    </>
  );
};

export default Connections;
