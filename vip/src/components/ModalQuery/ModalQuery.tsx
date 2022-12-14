/* eslint-disable consistent-return */
import React, { useState, useEffect } from "react";
import { Button, Input, Modal } from "antd";
import Title from "antd/es/typography/Title";
import { AnyAction } from "redux";
import { useDispatch } from "react-redux";
import { ThunkDispatch } from "redux-thunk";
import { text } from "stream/consumers";
import moment from "moment";
import FormClickHouse from "../FormClickHouse/FormClickHouse";
import SelectComponent from "../SelectComponent/SelectComponent";
import { AppStateType } from "../../redux/store";
import { useTypedSelector } from "../../hooks/useTypedSelector";
import {
  fetchConnections,
  saveQuery,
  testQuery,
} from "../../redux/action-creators/connections";

const optionsName = [
  {
    value: "1",
    label: "xxx",
  },
  {
    value: "2",
    label: "yyy",
  },
  {
    value: "3",
    label: "zzz",
  },
];

const optionsFunction = [
  {
    value: "Outliers",
    label: "Outliers",
  },
  {
    value: "Hosted players",
    label: "Hosted players",
  },
];

const ModalClickHouse = () => {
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
      data: moment().format(),
    };
    console.log("test query", {
      sql_query: inputValue,
      connection_name: selectName.label,
      connection_function: selectFunction,
      connection_id: selectName.value,
      data: moment().format(),
    });

    dispatch(saveQuery(testQueryResult));
    setIsModalOpen(false);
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
      connection_id: selectName.value,
      data: moment().format(),
    };
    console.log("test query", {
      sql_query: inputValue,
      connection_name: selectName.label,
      connection_function: selectFunction,
      connection_id: selectName.value,
      data: moment().format(),
    });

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

            <Button key="submit" type="primary" onClick={handleFinish}>
              Save
            </Button>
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
          defaultValue="Connection name"
          onChange={handleSelectNameChange}
        />
        <SelectComponent
          options={optionsFunction}
          defaultValue="Function"
          onChange={handleSelectFunctionChange}
          className="select"
        />
      </div>
      <div>
        <Title level={5}>Players list query</Title>

        <TextArea
          rows={6}
          placeholder="SQL Query:"
          onChange={handleInputChange}
          name={inputValue}
        />
        {testAnswer && <div>{`Answer from server: ${answer}`}</div>}
      </div>
    </Modal>
  );
};

export default ModalClickHouse;
