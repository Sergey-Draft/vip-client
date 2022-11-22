/* eslint-disable import/no-extraneous-dependencies */
import React, { useState } from "react";
import {
  OrderedListOutlined,
  FileOutlined,
  SettingOutlined,
  TeamOutlined,
  UserOutlined,
  MailOutlined,
  HomeOutlined,
  WechatOutlined,
} from "@ant-design/icons";
<<<<<<< HEAD
import { Col, MenuProps, Row } from "antd";
import { Breadcrumb, Layout, Menu, Avatar } from "antd";
import { Button } from "antd";
=======
import {
  Col,
  Divider,
  MenuProps,
  Row,
  Breadcrumb,
  Layout,
  Menu,
  Avatar,
  Button,
} from "antd";
>>>>>>> 4cbb3472213e842d7893bd7e534f948ebc2fe532
import {
  Navigate,
  NavLink,
  Route,
  Routes,
  useNavigate,
} from "react-router-dom";
<<<<<<< HEAD
import Groups from "./components/Groups";
=======

import Groups from "./components/Groups";
import Statistics from "./components/Statistics";
>>>>>>> 4cbb3472213e842d7893bd7e534f948ebc2fe532
import Massmail from "./components/Mail";
import Login from "./components/LoginForm/Login";
import isUserLoggedIn from "./helpers/isUserLoggedIn";
import DaashBoard from "./components/DaashBoard";

const { Header, Content, Footer, Sider } = Layout;

type MenuItem = Required<MenuProps>["items"][number];

function getItem(
  label: React.ReactNode,
  key: React.Key,
  icon?: React.ReactNode,
  children?: MenuItem[], // выпадающие менюшки
  style?: Record<string, unknown>
): MenuItem {
  return {
    key,
    icon,
    children,
    label,
    style,
  } as MenuItem;
}

const items: MenuItem[] = [
  getItem(<NavLink to="/">Dashboard</NavLink>, "1", <HomeOutlined />),
  getItem(
    <NavLink to="/app/groups">Reports</NavLink>,
    "2",
    <OrderedListOutlined />
  ),
  getItem(
    <NavLink to="/app/statistics">Messages</NavLink>,
    "3",
    <MailOutlined />
  ),
  getItem("User", "sub1", <UserOutlined />, [
    getItem("Tom", "4"),
    getItem("Bill", "5"),
    getItem("Alex", "6"),
  ]),
  getItem("Team", "sub2", <TeamOutlined />, [
    getItem("Team 1", "7"),
    getItem("Team 2", "8"),
  ]),
  getItem("Support", "9", <WechatOutlined />, undefined, {
    marginTop: "40px",
  }),
  getItem("Settings", "10", <SettingOutlined />),
];

// const itemsSettings: MenuItem[] = [
//   getItem("Support", "9", <WechatOutlined />),
//   getItem("Settings", "10", <SettingOutlined />),
// ];

const App: React.FC = () => {
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);
  const [openLogin, setOpenLogin] = useState(false);

  const handleLogout: React.MouseEventHandler<HTMLButtonElement> = () => {
    localStorage.removeItem("acrm-vip-user");
    localStorage.removeItem("acrm-vip-user-password");
    navigate(0);
  };

  const handleLogin: React.MouseEventHandler<HTMLButtonElement> = () => {
    setOpenLogin(true);
    console.log("hello");
    navigate("/app/login");
  };

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider
        collapsible
        collapsed={collapsed}
        onCollapse={(value) => setCollapsed(value)}
      >
        <div className="logo" />
        <Menu
          defaultOpenKeys={["1"]}
          theme="dark"
          defaultSelectedKeys={["1"]}
          mode="inline"
          items={items}
        />
      </Sider>
      <Layout className="site-layout">
        <Header
          className="site-layout-background"
          style={{ padding: 0, alignItems: "center" }}
        >
          <Row>
            <Col span={20}>
              <NavLink to="/">
                {" "}
                <Button type="link">Home</Button>{" "}
              </NavLink>
            </Col>
            <Col span={4} style={{ textAlign: "end" }}>
              {isUserLoggedIn() ? (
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
                    {JSON.parse(localStorage.getItem("acrm-vip-user") || "")}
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
        <Content style={{ margin: "0 16px" }}>
          <Breadcrumb style={{ margin: "16px 0" }}>
            <Breadcrumb.Item>User</Breadcrumb.Item>
            <Breadcrumb.Item>Bill</Breadcrumb.Item>
          </Breadcrumb>
          <Routes>
            <Route path="/" element={<Navigate to="/app" />} />
            <Route path="/app//*" element={<DaashBoard />} />
            <Route
              path="/app/login"
              element={<Login isModalOpen={openLogin} />}
            />

            <Route path="/app/groups" element={<Groups />} />
            <Route path="/app/statistics" element={<Massmail />} />
          </Routes>
        </Content>
        <Footer style={{ textAlign: "center" }}>
          VIP project <Button type="link">Primary Button</Button>{" "}
        </Footer>
      </Layout>
    </Layout>
  );
};

export default App;
