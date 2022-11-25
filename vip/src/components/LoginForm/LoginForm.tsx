import React from "react";
import { LockOutlined, UserOutlined } from "@ant-design/icons";
import { Button, Checkbox, Form, Input, Modal } from "antd";
import "./LoginForm.scss";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import loginAPI from "../../api/loginAPI";

type LoginPropType = {
  isModalOpen: boolean;
};

const LoginForm: React.FC<LoginPropType> = ({ isModalOpen }) => {
  const navigate = useNavigate();
  // modal actions
  console.log(isModalOpen);
  const [open, setOpen] = React.useState(true);
  const [confirmLoading, setConfirmLoading] = React.useState(false);
  const [modalText, setModalText] = React.useState("Content of the modal");

  const showModal = () => {
    setOpen(true);
  };

  const handleOk = () => {
    setModalText("The modal will be closed after two seconds");
    setConfirmLoading(true);
    setTimeout(() => {
      setOpen(false);
      setConfirmLoading(false);
      navigate("/");
    }, 2000);
  };

  const handleCancel = () => {
    console.log("Clicked cancel button");
    setOpen(false);
    navigate("/");
  };

  const onFinish = (values: any) => {
    console.log("Received values of form: ", values);
    localStorage.setItem("acrm-vip-user", JSON.stringify(values.username));
    localStorage.setItem(
      "acrm-vip-user-password",
      JSON.stringify(values.password)
    );

    // ------------------------ JSON RPC tests ------------------------

    const data = {
      email: "ekaterinak@tachyon-analytics.com",
      password: "123",
    };

    const body = `{
      "jsonrpc": "2.0",
      "id": 2,
      "method": "auth_email",
      "params": ${data}
    }`;

    axios
      .post(
        "https://acit.by/players",
        JSON.stringify({
          jsonrpc: "2.0",
          id: 2,
          method: "players",
          params: {},
        })
      )
      .then((data2) => console.log(data2.data.result));

    // const options = {
    //   method: "POST",
    //   headers: {
    //     "Content-Type": "application/json;charset=utf-8",
    //   },
    //   body: JSON.stringify(data),
    // };

    // fetch("https://acit.by/auth_email", options)
    //   .then((response) => console.log(response))
    //   .catch((error) => console.log(error));

    // ------------------------ JSON RPC tests ------------------------
    navigate("/");
  };

  return (
    <Modal
      title="Title"
      open={open}
      onOk={handleOk}
      confirmLoading={confirmLoading}
      onCancel={handleCancel}
    >
      <div className="login__form">
        <Form
          name="normal_login"
          className="login-form"
          initialValues={{
            remember: true,
            username: "ekaterinak@tachyon-analytics.com",
            password: "123",
          }}
          onFinish={onFinish}
        >
          <Form.Item
            name="username"
            rules={[{ required: true, message: "Please input your Username!" }]}
          >
            <Input
              prefix={<UserOutlined className="site-form-item-icon" />}
              placeholder="Username"
            />
          </Form.Item>
          <Form.Item
            name="password"
            rules={[{ required: true, message: "Please input your Password!" }]}
          >
            <Input
              prefix={<LockOutlined className="site-form-item-icon" />}
              type="password"
              placeholder="Password"
            />
          </Form.Item>
          <Form.Item>
            <Form.Item name="remember" valuePropName="checked" noStyle>
              <Checkbox>Remember me</Checkbox>
            </Form.Item>

            {/* <a className="login-form-forgot" href="">
            Forgot password
          </a> */}
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              className="login-form-button"
            >
              Log in
            </Button>
<<<<<<< HEAD:vip/src/components/LoginForm/LoginForm.tsx
            {/* Or <a href="">register now!</a> */}
=======
            Or{" "}
            <a href="https://ant.design/docs/react/introduce">register now!</a>
>>>>>>> 0520d7ea3c0f21ae1df90fea081e5f1024f9244a:vip/src/components/LoginForm/Login.tsx
          </Form.Item>
        </Form>
      </div>
    </Modal>
  );
};

export default LoginForm;
