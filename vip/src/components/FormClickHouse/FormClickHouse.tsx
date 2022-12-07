/* eslint-disable react/prop-types */
/* eslint-disable no-alert */
import React from "react";
import { Button, Form, Input } from "antd";

interface FormClickHouseType {
  dataConnection: (data: any) => void;
}

const FormClickHouse = ({ dataConnection }: FormClickHouseType) => {
  const onFinish = (values: any) => {
    const result = {
      save_connection: {
        connector_name: "clickhouse",
        ...values,
      },
    };
    console.log("Success:", result);
    alert("Success connection");
    dataConnection(result);
  };

  const onFinishFailed = (errorInfo: any) => {
    alert("Enter all inputs");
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
        rules={[{ required: true, message: "Please input name of database!" }]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        label="Host"
        name="host"
        rules={[{ required: true, message: "Please input host!" }]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        label="Port"
        name="port"
        rules={[{ required: true, message: "Please input port!" }]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        label="Database/ Schema:"
        name="database"
        rules={[{ required: true, message: "Please input database/schema!" }]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        label="Username"
        name="user"
        rules={[{ required: true, message: "Please input your username!" }]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        label="Password"
        name="password"
        rules={[{ required: true, message: "Please input your password!" }]}
      >
        <Input.Password />
      </Form.Item>
      <Form.Item wrapperCol={{ offset: 8, span: 16 }}>
        <Button type="primary" htmlType="submit">
          Test connection
        </Button>
      </Form.Item>
    </Form>
  );
};

export default FormClickHouse;
