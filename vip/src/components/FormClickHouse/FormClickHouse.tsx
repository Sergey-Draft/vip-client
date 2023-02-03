/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable consistent-return */
/* eslint-disable react/prop-types */
/* eslint-disable no-alert */
import React, { useState } from "react";
import { Button, Form, Input } from "antd";
import { ThunkDispatch } from "redux-thunk";
import { AnyAction } from "redux";
import { useDispatch } from "react-redux";
import { AppStateType } from "../../redux/store";
import { testConnections } from "../../redux/action-creators/connections";
import { useTypedSelector } from "../../hooks/useTypedSelector";
import "./FormClickHouse.scss";
import { CLICKHOUSE } from "../../helpers/ConnectorTypes";

interface FormClickHouseType {
  dataConnection: (data: any) => void;
  dataForEditDatabase: any;
}

const FormClickHouse = ({
  dataConnection,
  dataForEditDatabase,
}: FormClickHouseType) => {
  const [answerTest, setAnswerTest] = useState<boolean>(false);

  const dispatch: ThunkDispatch<AppStateType, never, AnyAction> = useDispatch();

  const { answer } = useTypedSelector((state) => state.connections);

  console.log("dataForEditDatabase", dataForEditDatabase);

  if (dataForEditDatabase) {
    console.log(
      "connection_id",
      dataForEditDatabase.connection_id,
      dataForEditDatabase.connection_name
    );
  }

  const onFinish = (values: any) => {
    const result = {
      connection_id: dataForEditDatabase
        ? dataForEditDatabase.connection_id
        : "",
      connector_type: CLICKHOUSE,
      connection_name: values.connection_name,
      data: {
        user: values.user,
        password: values.password,
        port: values.port,
        host: values.host,
        database: values.database,
      },
    };

    // const result = {
    //   connector_type: "clickhouse",
    //   ...values,
    // };
    dataConnection(result);
    dispatch(testConnections(result));
    setAnswerTest(true);

    console.log("test connection result", result);
  };

  const onFinishFailed = (errorInfo: any) => {
    console.log("Failed:", errorInfo);
  };

  return (
    <Form
      name="basic"
      labelCol={{ span: 8 }}
      wrapperCol={{ span: 16 }}
      initialValues={{ remember: true }}
      onFinish={onFinish}
      onFinishFailed={onFinishFailed}
      autoComplete="off"
    >
      <Form.Item
        label="Name"
        name="connection_name"
        initialValue={
          dataForEditDatabase ? dataForEditDatabase.connection_name : ""
        }
        rules={[{ required: true, message: "Please input name of database!" }]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        label="Host"
        name="host"
        initialValue={
          dataForEditDatabase
            ? dataForEditDatabase.data.host ||
              dataForEditDatabase.data.data.host // DELETE  data
            : ""
        }
        rules={[{ required: true, message: "Please input host!" }]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        label="Port"
        name="port"
        initialValue={
          dataForEditDatabase
            ? dataForEditDatabase.data.port ||
              dataForEditDatabase.data.data.port
            : ""
        }
        rules={[{ required: true, message: "Please input port!" }]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        label="Database/ Schema:"
        name="database"
        initialValue={
          dataForEditDatabase
            ? dataForEditDatabase.data.database ||
              dataForEditDatabase.data.data.database
            : ""
        }
        rules={[{ required: true, message: "Please input database/schema!" }]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        label="Username"
        name="user"
        initialValue={
          dataForEditDatabase
            ? dataForEditDatabase.data.user ||
              dataForEditDatabase.data.data.user
            : ""
        }
        rules={[{ required: true, message: "Please input your username!" }]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        label="Password"
        name="password"
        initialValue={
          dataForEditDatabase
            ? dataForEditDatabase.data.password ||
              dataForEditDatabase.data.data.password
            : ""
        }
        rules={[{ required: true, message: "Please input your password!" }]}
      >
        <Input.Password />
      </Form.Item>
      <Form.Item wrapperCol={{ offset: 8, span: 16 }}>
        <Button type="primary" htmlType="submit">
          Test connection
        </Button>
      </Form.Item>
      {answerTest && (
        <div className="text__form">{`Answer from server:  ${answer}`}</div>
      )}
    </Form>
  );
};

export default FormClickHouse;
