import React, { useEffect, useState } from "react";
import Title from "antd/es/typography/Title";
import { Button, Input, Popconfirm, Table, Tag } from "antd";
import { ColumnsType } from "antd/es/table";

import "./Connections.scss";
import { ThunkDispatch } from "redux-thunk";
import { AnyAction } from "redux";
import { useDispatch } from "react-redux";

import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import Modal from "antd/es/modal/Modal";
import { useLocation } from "react-router-dom";
import clickHouse from "../../assets/icons/clickhouse.svg";
import intercom from "../../assets/icons/intercom.svg";
import jivosite from "../../assets/icons/jivosite.webp";
import bigquery from "../../assets/icons/bigquery.svg";
import ModalClickHouse from "../../components/ModalClickHouse/ModalClickHouse";
import ButtonIcon from "../../components/Button/Button";
import ModalQuery from "../../components/ModalQuery/ModalQuery";
import { useTypedSelector } from "../../hooks/useTypedSelector";
import { AppStateType } from "../../redux/store";
import {
  deleteConnections,
  deleteQuery,
  fetchConnections,
} from "../../redux/action-creators/connections";
import ModalJivoIntegration from "../../components/ModalJivoIntegration/ModalJivoIntegration";
import ModalBigQuery from "../../components/ModalBigQuery/ModalBigQuery";
import { BIGQUERY, CLICKHOUSE, JIVOSITE } from "../../helpers/ConnectorTypes";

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

const listIcons = [
  // { icon: clickHouse },
  // { icon: bigquery },
  // { icon: jivosite },
  { icon: intercom },
];

const initialDataType = {
  connections: [],
  datasources: [],
};

const Connections = () => {
  const [isVisibleDatabase, setIsVisibleDatabase] = useState<boolean>(false);
  const [showModal, setShowModal] = useState(false);
  const [showJivoModal, setShowJivoModal] = useState(false);
  const [showModalQuery, setShowModalQuery] = useState(false);
  const [data, setData] = useState<any>([]);
  const [isEditingDatabase, setIsEditingDatabase] = useState<boolean>(false);
  const [isEditingQuery, setIsEditingQuery] = useState<boolean>(false);
  const [dataForEditQuery, setDataForEditQuery] = useState<any>();
  const [dataForEditDatabase, setDataForEditDatabase] = useState<any>("");
  const [showModalBigQuery, setShowModalBigQuery] = useState<boolean>(false);
  // const [isUpdate, setIsUpdate] = useState<boolean>(false);
  const [isEditingModalBigQuery, setIsEditingModalBigQuery] =
    useState<boolean>(false);
  // const [isEditModalClickHouse, setIsEditModalClickHouse] =
  //   useState<boolean>(false);

  // const [uniqueJivoURL, setJivoURL] = useState({
  //   URL: "",
  //   error: "",
  // });

  const pilotUser: string | null = JSON.parse(
    localStorage.getItem("acrm-vip-user") as string
  );

  console.log("pilotUser >>>>>>>>>>>>>>", pilotUser);

  const location = useLocation();

  console.log("data", data);

  let listServerConnections;
  let listServerQueries;

  if (data.connections) {
    listServerConnections = data.connections.map((item: any) => ({
      connection_id: item.connection_id,
      connector_type:
        item.connector_type.charAt(0).toUpperCase() +
        item.connector_type.slice(1),
      connection_name:
        item.connection_name.charAt(0).toUpperCase() +
        item.connection_name.slice(1),
      // name: item.name.charAt(0).toUpperCase() + item.name.slice(1),
      data: item.data,
    }));
  }

  if (data.datasources) {
    listServerQueries = data.datasources.map((item: any) => ({
      connection_id: item.connection_id,
      connection_function:
        item.connection_function.charAt(0).toUpperCase() +
        item.connection_function.slice(1),
      connection_name:
        item.connection_name.charAt(0).toUpperCase() +
        item.connection_name.slice(1),
      date: item.date,
      function_id: item.function_id,
      sql_query: item.sql_query,
      valid: item.valid,
    }));
  }

  const { connections } = useTypedSelector((state) => state.connections);

  const dispatch: ThunkDispatch<AppStateType, never, AnyAction> = useDispatch();

  useEffect(() => {
    dispatch(fetchConnections());
  }, []);

  useEffect(() => {
    setData(connections);
  }, [connections]);

  const onDeleteDatabase = (record: { connection_id: string }) => {
    dispatch(deleteConnections(record.connection_id));
  };

  const onEditDatabase = (record: any) => {
    // setIsUpdate((prev) => !prev);
    // setIsUpdate(true);

    if (record.connector_type === CLICKHOUSE) {
      setIsEditingDatabase((prev) => !prev);
      // setIsEditModalClickHouse((prev) => !prev);
    }
    if (record.connector_type === JIVOSITE) {
      setShowJivoModal((prev) => !prev);
    }
    if (record.connector_type === BIGQUERY) {
      setIsEditingModalBigQuery((prev) => !prev);
    }
    setDataForEditDatabase({ ...record });
  };

  const onDeleteQuery = (record: any) => {
    dispatch(deleteQuery(record.function_id));
  };

  const onEditQuery = (record: any) => {
    setIsEditingQuery((prev) => !prev);
    setDataForEditQuery({ ...record });
  };

  const columns: ColumnsType<ListServerConnectionsType> = [
    {
      title: "Name (database)",
      dataIndex: "connection_name",
    },
    {
      title: "Connector type",
      dataIndex: "connector_type",
    },
    {
      title: "Actions",
      render: (record) => (
        <>
          {pilotUser === "pilot" ? (
            <EditOutlined />
          ) : (
            <EditOutlined
              onClick={() => {
                onEditDatabase(record);
              }}
            />
          )}
          {pilotUser === "pilot" ? (
            <DeleteOutlined
              style={{ color: "red", marginLeft: "10px" }}
              disabled
            />
          ) : (
            <Popconfirm
              title="Sure to delete?"
              onConfirm={() => onDeleteDatabase(record)}
            >
              <DeleteOutlined style={{ color: "red", marginLeft: "10px" }} />
            </Popconfirm>
          )}
        </>
      ),
    },
  ];

  const columnsQuery: ColumnsType<ListServerQueriesType> = [
    {
      title: "Name datasources",
      dataIndex: "connection_name",
    },
    {
      title: "Function",
      dataIndex: "connection_function",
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
    {
      title: "Actions",
      render: (record) => (
        <>
          {pilotUser === "pilot" ? (
            <EditOutlined />
          ) : (
            <EditOutlined
              onClick={() => {
                onEditQuery(record);
              }}
            />
          )}
          {pilotUser === "pilot" ? (
            <DeleteOutlined
              style={{ color: "red", marginLeft: "10px" }}
              disabled
            />
          ) : (
            <Popconfirm
              title="Sure to delete?"
              onConfirm={() => onDeleteQuery(record)}
            >
              <DeleteOutlined style={{ color: "red", marginLeft: "10px" }} />
            </Popconfirm>
          )}
        </>
      ),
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

  const handleJivoClick = () => {
    setShowJivoModal((prev) => !prev);
    // connectionsApi
    //   .getJivoURL()
    //   .then((response) => {
    //     setJivoURL((prev) => ({ ...prev, URL: response.data }));
    //     console.log("jivodata", uniqueJivoURL);
    //   })

    //   .catch((error) => {
    //     setJivoURL((prev) => ({ ...prev, error: error.message }));
    //     console.log("jivodata", uniqueJivoURL);
    //   });
  };

  const handleBigQueryClick = () => {
    setShowModalBigQuery((prev) => !prev);
  };

  return (
    <>
      <div
        style={{
          marginTop: "20px",
          display: "flex",
          justifyContent: "flex-start",
          alignItems: "center",
        }}
      >
        <Title level={4} style={{ margin: "10px" }}>
          List of connections
        </Title>
        <Button type="primary" onClick={handleClick}>
          Add connection
        </Button>
      </div>
      <Table
        columns={columns}
        dataSource={listServerConnections}
        scroll={{ y: "70vh" }}
        rowKey="connection_id"
        pagination={false}
        size="middle"
      />
      {isEditingDatabase && (
        <ModalClickHouse
          dataForEditDatabase={dataForEditDatabase}
          isUpdate
          click="pilot"
        />
      )}
      {isVisibleDatabase && (
        <div>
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
                <img src={clickHouse} alt={clickHouse} title="ClickHouse" />
                {/* {listIcons.map((item) => (
                  <img
                    key={item.icon}
                    src={item.icon}
                    style={{ width: "100%", marginLeft: "20px" }}
                    alt={item.icon}
                  />
                ))} */}
              </div>
            </ButtonIcon>
            <ButtonIcon
              onClick={handleJivoClick}
              className="button__connections"
            >
              <div
                style={{
                  width: "60px",
                  height: "60px",
                  display: "flex",
                }}
              >
                <img src={jivosite} alt={jivosite} title="Jivosite" />
                {/* {listIcons.map((item) => (
                  <img
                    key={item.icon}
                    src={item.icon}
                    style={{ width: "100%", marginLeft: "20px" }}
                    alt={item.icon}
                  />
                ))} */}
              </div>
            </ButtonIcon>
            <ButtonIcon
              onClick={handleBigQueryClick}
              className="button__connections"
            >
              <div
                style={{
                  marginLeft: "10px",
                  width: "60px",
                  height: "60px",
                  display: "flex",
                }}
              >
                <img src={bigquery} alt={bigquery} title="BigQuery" />
              </div>
            </ButtonIcon>
            <ButtonIcon
              // onClick={handleModalClick}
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
                    style={{ width: "100%", marginLeft: "10px" }}
                    alt={item.icon}
                  />
                ))}
              </div>
            </ButtonIcon>
          </div>
          {showModal && (
            <ModalClickHouse
              dataForEditDatabase={{
                connection_name: "",
                connection_id: "",
                connector_type: CLICKHOUSE,
                data: {
                  database: "",
                  host: "",
                  password: "",
                  port: "",
                  user: "",
                },
              }}
              isUpdate={false}
            />
          )}
          {showJivoModal && <ModalJivoIntegration />}
        </div>
      )}
      <div
        style={{
          marginTop: "20px",
          display: "flex",
          justifyContent: "flex-start",
          alignItems: "center",
        }}
      >
        <Title level={4} style={{ margin: "10px" }}>
          Datasources table
        </Title>
        <Button type="primary" onClick={handleOpenModalClick}>
          Add datasource
        </Button>
      </div>
      <Table
        columns={columnsQuery}
        dataSource={listServerQueries}
        scroll={{ y: "70vh" }}
        rowKey="date"
        pagination={false}
        size="middle"
      />
      {isEditingQuery && (
        <ModalQuery
          dataForEditQuery={dataForEditQuery}
          isUpdate
          click="pilot"
        />
      )}
      {/* <div
        style={{
          marginTop: "20px",
          display: "flex",
          justifyContent: "flex-start",
          alignItems: "center",
        }}
      >
        <Title level={4} style={{ margin: "10px" }}>
          New datasource
        </Title>
        <Button type="primary" onClick={handleOpenModalClick}>
          Add datasource
        </Button>
      </div> */}
      {showModalQuery && (
        <ModalQuery
          isUpdate={false}
          dataForEditQuery={{
            connection_id: "",
            function_id: "",
            connection_name: "",
            connection_function: "",
            date: "",
            sql_query: "",
            valid: true,
          }}
        />
      )}
      {showModalBigQuery && (
        <ModalBigQuery
          // dataForEditDatabase={dataForEditDatabase}
          dataForEditDatabase={{
            connection_id: "",
            connection_name: "",
            connector_type: BIGQUERY,
            data: {
              project_id: "",
              credentials: "",
            },
          }}
          isUpdate={false}
        />
      )}
      {isEditingModalBigQuery && (
        <ModalBigQuery dataForEditDatabase={dataForEditDatabase} isUpdate />
      )}
    </>
  );
};

export default Connections;
