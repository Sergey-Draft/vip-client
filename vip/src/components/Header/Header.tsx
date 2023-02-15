import { Header } from "antd/es/layout/layout";
import React, { useContext, useState } from "react";
import { Col, Row, Avatar, Button } from "antd";
import { NavLink, useNavigate } from "react-router-dom";
import isLoggedIn from "../../helpers/isLoggedIn";
import { Context } from "../../helpers/Context";

const AppHeader = () => {
  const [isOpenLogin, setIsOpenLogin] = useState(true);
  const { setContext } = useContext(Context);
  const { context } = React.useContext(Context);
  const navigate = useNavigate();
  // const [openLogin, setOpenLogin] = useState(false);

  const handleLogout: React.MouseEventHandler<HTMLButtonElement> = () => {
    localStorage.removeItem("acrm-vip-user");
    localStorage.removeItem("acrm-vip-user-password");
    localStorage.removeItem("jwt");
    localStorage.removeItem("description");
    localStorage.removeItem("buttonClick");
    setContext({ ...context, isLandingHide: null });
    navigate("/", { replace: true });
    // setIsOpenLogin(true);
    // setContext({ ...context, isOpenLogin });
    // localStorage.removeItem("isLanding");
  };

  console.log("header context", context);

  const handleLogin: React.MouseEventHandler<HTMLButtonElement> = () => {
    // setOpenLogin(true);
    // console.log("hello", location.pathname);
    navigate(0);
  };

  return (
    <Header
      className="site-layout-background"
      style={{
        padding: 0,
        alignItems: "center",
        boxShadow: "0px 6px 16px -3px rgba(34, 60, 80, 0.28)",
      }}
    >
      <Row>
        <Col
          span={15}
          style={{ textAlign: "start", display: "flex", flexDirection: "row" }}
        >
          <NavLink to="/">
            {" "}
            <Button type="link">Home</Button>{" "}
          </NavLink>
        </Col>

        <Col span={9} style={{ textAlign: "end" }}>
          {isLoggedIn() ? (
            <>
              <Avatar
                style={{
                  color: "#f56a00",
                  backgroundColor: "#fde3cf",
                  margin: "0 20px",
                }}
                size={40}
              >
                {" "}
                {JSON.parse(localStorage.getItem("acrm-vip-user") || "")
                  ?.slice(0, 1)
                  .toUpperCase()}
              </Avatar>
              <Button type="link" onClick={handleLogout}>
                Logout
              </Button>
            </>
          ) : (
            <Button type="link" onClick={handleLogin}>
              Login
            </Button>
          )}
        </Col>
      </Row>
    </Header>
  );
};

export default AppHeader;
