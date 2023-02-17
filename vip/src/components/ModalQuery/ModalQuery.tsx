/* eslint-disable react/require-default-props */
/* eslint-disable no-nested-ternary */
/* eslint-disable react/prop-types */
/* eslint-disable consistent-return */
import React, { useState, useEffect } from "react";
import { Button, Input, Modal } from "antd";
import Title from "antd/es/typography/Title";
import { AnyAction } from "redux";
import { useDispatch } from "react-redux";
import { ThunkDispatch } from "redux-thunk";
import moment from "moment";
import SelectComponent from "../SelectComponent/SelectComponent";
import { AppStateType } from "../../redux/store";
import { useTypedSelector } from "../../hooks/useTypedSelector";
import {
  fetchConnections,
  saveQuery,
  testQuery,
  updateQueries,
} from "../../redux/action-creators/connections";

import "./ModalQuery.scss";
import { pilotUser } from "../../helpers/Constants";

const optionsFunction = [
  {
    value: "Outliers",
    label: "Outliers",
  },
  {
    value: "Hosted players",
    label: "Hosted players",
  },
  {
    value: "Kpi",
    label: "Kpi",
  },
  {
    value: "All players",
    label: "All players",
  },
];

type ModalClickHouseType = {
  dataForEditQuery:
    | {
        connection_function: string;
        connection_id: string;
        connection_name: string;
        date: string;
        function_id: string;
        sql_query: string;
        valid: boolean;
      }
    | undefined;
  isUpdate: boolean;
  click?: string;
};

const ModalClickHouse = ({
  dataForEditQuery,
  isUpdate,
  click,
}: ModalClickHouseType) => {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(true);
  const [inputValue, setInputValue] = useState<string>("");
  const [selectName, setSelectName] = useState<any>("");
  const [selectFunction, setSelectFunction] = useState<string>("");
  const [data, setData] = useState<any>([]);
  const [listSelectName, setListSelectName] = useState<[] | undefined>([]);
  const [toggle, setToggle] = useState<boolean>(false);
  const [testAnswer, setTestAnswer] = useState<boolean>(false);

  const { connections, answer } = useTypedSelector(
    (state) => state.connections
  );

  console.log("click", click);

  const listServerConnections = data.connections;

  const dispatch: ThunkDispatch<AppStateType, never, AnyAction> = useDispatch();

  useEffect(() => {
    dispatch(fetchConnections());
  }, []);

  useEffect(() => {
    setData(connections);
  }, [connections]);

  useEffect(() => {
    if (listServerConnections) {
      setListSelectName(
        listServerConnections.map((item: any) => ({
          value: item.connection_id,
          label: item.connection_name,
        }))
      );
    }
    if (!listServerConnections) return undefined;
  }, [listServerConnections]);

  const handleToggle = () => {
    setToggle(!toggle);
  };

  const { TextArea } = Input;

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleFinish = () => {
    const testQueryResult = {
      sql_query: inputValue,
      connection_name: selectName.label,
      connection_function: selectFunction,
      connection_id: selectName.value,
      date: moment().format(),
      valid: true,
    };

    dispatch(saveQuery(testQueryResult));
    setIsModalOpen(false);
  };

  const handleUpdate = () => {
    setIsModalOpen(false);

    const updateQueryResult = {
      sql_query: inputValue,
      connection_name: dataForEditQuery?.connection_name,
      connection_function: dataForEditQuery?.connection_function,
      connection_id: dataForEditQuery?.connection_id,
      function_id: dataForEditQuery?.function_id,
      date: moment().format(),
      valid: true,
    };

    dispatch(updateQueries(updateQueryResult));
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInputValue(event.target.value);
  };

  const handleSelectNameChange = (value: any, label: any) => {
    setSelectName(label);
  };

  const handleSelectFunctionChange = (value: string) => {
    setSelectFunction(value);
  };

  const handleTestQuery = () => {
    const testQueryResult = {
      sql_query: inputValue,
      connection_name: selectName.label,
      connection_function: selectFunction,
      connection_id: selectName.value || dataForEditQuery?.connection_id,
      date: moment().format(),
      valid: true,
      function_id: "" || dataForEditQuery?.function_id,
    };

    // const testQueryResult = {
    //   sql_query: inputValue,
    //   connection_name: selectName.label || dataForEditQuery?.connection_name,
    //   connection_function:
    //     selectFunction || dataForEditQuery?.connection_function,
    //   connection_id: selectName.value || dataForEditQuery?.connection_id,
    //   function_id: dataForEditQuery?.function_id,
    //   date: moment().format(),
    //   valid: true,
    // };

    dispatch(testQuery(testQueryResult));
    setTestAnswer(true);
  };

  return (
    <Modal
      open={isModalOpen}
      onOk={handleOk}
      onCancel={handleCancel}
      width={800}
      footer={[
        <div
          key="1"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Button key="send" type="primary" onClick={handleTestQuery}>
            Test query
          </Button>

          <div>
            <Button key="back" onClick={handleCancel}>
              Cancel
            </Button>

            {isUpdate ? (
              <Button key="submit" type="primary" onClick={handleUpdate}>
                Update
              </Button>
            ) : (
              <Button key="submit" type="primary" onClick={handleFinish}>
                Save
              </Button>
            )}
          </div>
        </div>,
      ]}
    >
      <Title level={4} style={{ textAlign: "center" }}>
        Connect to a database
      </Title>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "20px",
        }}
      >
        <SelectComponent
          options={listSelectName}
          disabled={isUpdate}
          defaultValue={
            dataForEditQuery
              ? dataForEditQuery.connection_name
              : "Connection name"
          }
          onChange={handleSelectNameChange}
        />
        <SelectComponent
          options={optionsFunction}
          disabled={isUpdate}
          defaultValue={
            dataForEditQuery
              ? dataForEditQuery.connection_function.toLocaleUpperCase()
              : "Function"
          }
          onChange={handleSelectFunctionChange}
          className="select"
        />
      </div>
      <div>
        <Title level={5}>Players list query</Title>

        <TextArea
          rows={20}
          defaultValue={dataForEditQuery ? dataForEditQuery.sql_query : ""}
          placeholder="SQL Query:"
          onChange={handleInputChange}
          name={inputValue}
        />
        {testAnswer && (
          <div className="text__form">{`Answer from server: ${answer}`}</div>
        )}
      </div>
    </Modal>
  );
};

export default ModalClickHouse;
