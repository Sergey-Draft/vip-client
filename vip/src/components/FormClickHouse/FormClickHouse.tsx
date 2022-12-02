import React from "react";
import { Button, Checkbox, Form, Input } from "antd";

const FormClickHouse = () => {
  const onFinish = (values: any) => {
    console.log("Success:", values);
    alert("Success connection");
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
        name="name"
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
        name="username"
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

      {/* <Form.Item
        name="remember"
        valuePropName="checked"
        wrapperCol={{ offset: 8, span: 16 }}
      >
        <Checkbox>Remember me</Checkbox>
      </Form.Item> */}

      <Form.Item wrapperCol={{ offset: 8, span: 16 }}>
        <Button
          type="primary"
          htmlType="submit"
          //   onClick={() => alert("Connection success")}
        >
          Test connection
        </Button>
      </Form.Item>
    </Form>
  );
};

export default FormClickHouse;
