import React, { useEffect, useState } from "react";
import Title from "antd/es/typography/Title";
import { Button, Table, Tag } from "antd";
import { ColumnsType } from "antd/es/table";

import "./Connections.scss";
import { ThunkDispatch } from "redux-thunk";
import { AnyAction } from "redux";
import { useDispatch } from "react-redux";
import clickHouse from "../../assets/icons/clickhouse.svg";
import intercom from "../../assets/icons/intercom.svg";
import jivosite from "../../assets/icons/jivosite.webp";
import bigquery from "../../assets/icons/bigquery.svg";
import ModalClickHouse from "../../components/ModalClickHouse/ModalClickHouse";
import ButtonIcon from "../../components/Button/Button";
import ModalQuery from "../../components/ModalQuery/ModalQuery";
import { useTypedSelector } from "../../hooks/useTypedSelector";
import { AppStateType } from "../../redux/store";
import { fetchConnections } from "../../redux/action-creators/connections";

interface DataType {
  connections: ListServerConnectionsType[];
  datasources: ListServerQueriesType[];
}

interface ListServerConnectionsType {
  connection_id: string;
  connection_name: string;
  connector_type: string;
}

interface ListServerQueriesType {
  connection_id: string;
  connection_name: string;
  function: string;
  date: string;
  function_id: string;
  valid: boolean;
}

// interface ListConnectionsType {
//   id: string;
//   database: string;
//   name: string;
//   icon: any;
// }

// interface ListQueriesType {
//   id: string;
//   connectionName: string;
//   function: string;
//   date: string;
//   valid: boolean;
// }

const listIcons = [
  { icon: clickHouse },
  { icon: bigquery },
  { icon: jivosite },
  { icon: intercom },
];

// const listConnections = [
//   {
//     id: "1",
//     database: "Clickhouse",
//     name: "Main database",
//     icon: clickHouse,
//   },
//   {
//     id: "2",
//     database: "Bigquery",
//     name: "xxx",
//     icon: bigquery,
//   },
//   {
//     id: "3",
//     database: "Jivosite",
//     name: "yyy",
//     icon: jivosite,
//   },
//   {
//     id: "4",
//     database: "Intercom",
//     name: "zzz",
//     icon: intercom,
//   },
// ];

// const listQueries = [
//   {
//     id: "1",
//     connectionName: "Xxx",
//     function: "Outliers",
//     date: "2022-11-10 12:20",
//     valid: true,
//   },
//   {
//     id: "2",
//     connectionName: "Yyy",
//     function: "KPI",
//     date: "2022-10-10 12:22",
//     valid: false,
//   },
// ];

const Connections = () => {
  const [isVisibleDatabase, setIsVisibleDatabase] = useState<boolean>(false);
  const [showModal, setShowModal] = useState(false);
  const [showModalQuery, setShowModalQuery] = useState(false);
  const [data, setData] = useState<any>([]);

  const listServerConnections = data.connections;
  const listServerQueries = data.datasources;

  const { connections, error, loading } = useTypedSelector(
    (state) => state.connections
  );

  console.log("data", connections);

  const dispatch: ThunkDispatch<AppStateType, never, AnyAction> = useDispatch();

  useEffect(() => {
    dispatch(fetchConnections());
  }, []);

  useEffect(() => {
    setData(connections);
  }, [connections]);

  const columns: ColumnsType<ListServerConnectionsType> = [
    {
      title: "Name (database)",
      dataIndex: "connection_name",
    },
    {
      title: "Connector type",
      dataIndex: "connector_type",
    },
  ];

  const columnsQuery: ColumnsType<ListServerQueriesType> = [
    {
      title: "Connection name",
      dataIndex: "connection_name",
    },
    {
      title: "Function",
      dataIndex: "function",
    },
    {
      title: "Date of the last successful operation",
      dataIndex: "date",
    },
    {
      title: "Status of query",
      dataIndex: "valid",
      render: (record) => {
        const color = record ? "green" : "red";
        if (record) {
          return (
            <Tag color={color} key={color}>
              Ok
            </Tag>
          );
        }
        return (
          <Tag color={color} key={color}>
            Error
          </Tag>
        );
      },
    },
  ];

  const handleClick = () => {
    setIsVisibleDatabase(true);
  };

  const handleModalClick = () => {
    setShowModal((prev) => !prev);
  };

  const handleOpenModalClick = () => {
    setShowModalQuery((prev) => !prev);
  };

  return (
    <>
      <Title level={4}>List of connections</Title>
      <Table
        columns={columns}
        dataSource={listServerConnections}
        scroll={{ y: "70vh" }}
        rowKey="id"
        pagination={false}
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
                {listIcons.map((item) => (
                  <img
                    key={item.icon}
                    src={item.icon}
                    style={{ width: "100%", marginLeft: "20px" }}
                    alt={item.icon}
                  />
                ))}
              </div>
            </ButtonIcon>
          </div>
          {showModal && <ModalClickHouse />}
        </>
      )}
      <Title level={4}>Datasources table</Title>
      <Table
        columns={columnsQuery}
        dataSource={listServerQueries}
        scroll={{ y: "70vh" }}
        rowKey="id"
        pagination={false}
        size="middle"
      />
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
        <Button type="primary" onClick={handleOpenModalClick}>
          Add
        </Button>
      </div>
      {showModalQuery && <ModalQuery />}
    </>
  );
};

export default Connections;
