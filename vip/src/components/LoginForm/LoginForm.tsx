import React from "react";
import { LockOutlined, UserOutlined } from "@ant-design/icons";
import { Button, Checkbox, Form, Input, Modal } from "antd";
import "./LoginForm.scss";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import loginAPI from "../../api/login";

type LoginPropType = {
  isModalOpen?: boolean;
};

const LoginForm: React.FC<LoginPropType> = () => {
  const navigate = useNavigate();
  // modal actions
  const [open, setOpen] = React.useState(true);
  const [confirmLoading, setConfirmLoading] = React.useState(false);
  // const [modalText, setModalText] = React.useState("Content of the modal");

  const showModal = () => {
    setOpen(true);
  };

  const handleOk = () => {
    // setModalText("The modal will be closed after two seconds");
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

    const data = {
      email: "ekaterinak@tachyon-analytics.com",
      password: "123"
    };

// fetch('https://acit.by/auth_email', {
//   method: 'POST',
//   headers: {
//     'Content-Type': 'application/json',
//   },
//   credentials: "include",
//   body: JSON.stringify(data),
// })
//   .then((response) => response)
//   .then((data2) => {
//     console.log('Success:', data2);
//   })
//   .catch((error) => {
//     console.error('Error:', error);
//   });

//   fetch('https://acit.by/players',
//   {credentials: "include"
// })
//   .then((response) => response)
//   .then((data2) => {
//     console.log('Success:', data2);
//   })
//   .catch((error) => {
//     console.error('Error:', error);
//   });

//   fetch('https://acit.by/manager_players',
//   {credentials: "include"
// })
//   .then((response) => response)
//   .then((data2) => {
//     console.log('Success:', data2);
//   })
//   .catch((error) => {
//     console.error('Error:', error);
//   });

    // https://cors-anywhere.herokuapp.com/

      axios.post("https://acit.by/api/v1/auth_email", data, {withCredentials: true} )
        .then((response) => {
            console.log(response);
        })
        .catch((error) => {
          console.log(error);
        })

    navigate("/app");
  };

  return (
    <div className="login-page" >
    <Modal
    maskStyle ={{backgroundColor: "#fff"}}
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
            {/* Or <a href="">register now!</a> */}
          </Form.Item>
        </Form>
      </div>
    </Modal>
    </div>
  );
};

export default LoginForm;
