import React, { useEffect, useContext } from "react";
import { LockOutlined, UserOutlined } from "@ant-design/icons";
import { Button, Checkbox, Form, Input, Modal } from "antd";
import "./LoginForm.scss";
import { useMatch, useNavigate, useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { AnyAction } from "redux";
import { ThunkDispatch } from "redux-thunk";
import loginAPI from "../../api/loginApi";
import { setAuthToken } from "../../configs/axiosConfigDefault";
import { AppStateType } from "../../redux/store";
import { Context } from "../../helpers/Context";
import EscapeApp from "../../helpers/EscapeApp";

const LoginForm: React.FC = () => {
  const navigate = useNavigate();
  const params = useParams();
  const routeMatch = useMatch("/app/sandbox")
  console.log('params', params)
  console.log('routeMatch', routeMatch)
  // modal actions
  const [open, setOpen] = React.useState(true);
  const [confirmLoading, setConfirmLoading] = React.useState(false);
  // const [modalText, setModalText] = React.useState("Content of the modal");

  const { context } = useContext(Context);
  const { setContext } = useContext(Context);

  const dispatch: ThunkDispatch<AppStateType, never, AnyAction> = useDispatch();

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
    setContext({ ...context, isLandingHide: null });
    setOpen(false);
    window.location.replace("https://acrm.vip");
  };

  function setJwtTokenToStorage(token: any) {
    localStorage.setItem("jwt", token);
  }

  function getJwtTokenFromStorage() {
    return localStorage.getItem("jwt");
  }

  const setUserToStorage = () => {};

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
        // dispatch(fetchEntities())
        navigate("/app");
      })
      .catch((error) => {
        console.log(error);
      });
  };

  useEffect(() => {
    if (routeMatch) {
      setOpen(false);
      onFinish({ username: "pilot", password: "pilot_user" });
    }

    return console.log("SEND");
  }, []);

  return (
    <div className="login-page">
      <Modal
        maskStyle={{
          backgroundColor: "#e9eef5",
        }}
        width={400}
        className="login-container"
        // style={{boxShadow: "0px 49px 8px 3px rgba(32, 145, 235, 0.21)", borderRadius: "10px" }}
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
