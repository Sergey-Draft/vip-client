import React  from "react";
import { LockOutlined, UserOutlined } from "@ant-design/icons";
import { Button, Checkbox, Form, Input, Modal } from "antd";
import "./LoginForm.scss";
import { useMatch, useNavigate } from "react-router-dom";
import loginAPI from "../../api/loginApi";
import { setAuthToken } from "../../configs/axiosConfigDefault";

const LoginForm: React.FC = () => {
  const navigate = useNavigate();
  const routeMatch = useMatch("/app/sandbox")
  console.log('routeMatch', routeMatch)
  // modal actions
  const [open, setOpen] = React.useState(true);
  const [confirmLoading, setConfirmLoading] = React.useState(false);


  const handleOk = () => {
    // setModalText("The modal will be closed after two seconds");
    setConfirmLoading(true);
    setTimeout(() => {
      setOpen(false);
      setConfirmLoading(false);
      navigate("/");
    }, 500);
  };

  const handleCancel = () => {
    localStorage.removeItem("description");
    localStorage.removeItem("buttonClick");
    setOpen(false);
    window.location.replace("https://acrm.vip");
  };

  function setJwtTokenToStorage(token: any) {
    localStorage.setItem("jwt", token);
  }

  // function getJwtTokenFromStorage() {
  //   return localStorage.getItem("jwt");
  // }

  // const setUserToStorage = () => {};

  const onFinish = (values: any) => {
    localStorage.setItem("acrm-vip-user", JSON.stringify(values.username));
    localStorage.setItem(
      "acrm-vip-user-password",
      JSON.stringify(values.password)
    );

    const loginPayload = new FormData();
    loginPayload.append("username", values.username);
    loginPayload.append("password", values.password);

    loginAPI
      .AuthMe(loginPayload)
      .then((response: any) => {
        const token = response.data.access_token;
        setJwtTokenToStorage(token);

        setAuthToken(token);
        navigate("/app");
      })
      .catch((error) => {
        console.log(error);
      });
  };

   return (
    <div className="login-page">
        <Modal
        maskStyle={{
          backgroundColor: "#e9eef5",
        }}
        width={400}
        className="login-container"
        title="Log in to continue"
        open={open}
        onOk={handleOk}
        confirmLoading={confirmLoading}
        onCancel={handleCancel}
        footer={[]}
      >
        <div className="login__form">
          <Form
            name="normal_login"
            layout="vertical"
            className="login-form"
            initialValues={{
              remember: true,
              username: "",
              password: "",
            }}
            onFinish={onFinish}
          >
            <Form.Item
              name="username"
              label="name"
              rules={[
                { required: true, message: "Please input your Username!" },
              ]}
            >
              <Input
                prefix={<UserOutlined className="site-form-item-icon" />}
                placeholder="Username"
                size="large"
              />
            </Form.Item>
            <Form.Item
              name="password"
              label="password:"
              rules={[
                { required: true, message: "Please input your Password!" },
              ]}
            >
              <Input
                prefix={<LockOutlined className="site-form-item-icon" />}
                type="password"
                placeholder="Password"
                size="large"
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
              {/* Or <a href="">register now!</a> */}
            </Form.Item>
          </Form>
        </div>
      </Modal>

    </div>
  );
};

export default LoginForm;
