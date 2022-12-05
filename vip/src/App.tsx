/* eslint-disable import/no-extraneous-dependencies */
import React, { useState } from "react";
import {
  OrderedListOutlined,
  SettingOutlined,
  TeamOutlined,
  UserOutlined,
  MailOutlined,
  HomeOutlined,
  WechatOutlined,
  DatabaseOutlined,
} from "@ant-design/icons";
import {
  Col,
  MenuProps,
  Row,
  Breadcrumb,
  Layout,
  Menu,
  Avatar,
  Button,
} from "antd";
import {
  Navigate,
  NavLink,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from "react-router-dom";

import axios from "axios";
import Groups from "./components/Groups";
import Massmail from "./components/Mail";
import isUserLoggedIn from "./helpers/isUserLoggedIn";
import Players from "./components/Players/Players";
import ManagerPlayers from "./components/ManagerPlayers/ManagerPlayers";
import LoginForm from "./components/LoginForm/LoginForm";
import Dashboard from "./components/Dashboard";
import Connections from "./components/Connections/Connections";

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
  getItem(<NavLink to="app/dashboard">Dashboard</NavLink>, "1", <HomeOutlined />),
  // getItem(<NavLink to="/app/players">Players</NavLink>, "2", <TeamOutlined />),
  getItem("Players", "sub1", <TeamOutlined />, [
    getItem(
      <NavLink to="/app/players">All Players</NavLink>,
      "2",
      <TeamOutlined />
    ),
    getItem(
      <NavLink to="/app/players-manager">Hosted</NavLink>,
      "21",
      <TeamOutlined />
    ),
  ]),
  getItem(
    <NavLink to="/app/groups">Reports</NavLink>,
    "3",
    <OrderedListOutlined />
  ),
  getItem(
    <NavLink to="/app/statistics">Messages</NavLink>,
    "4",
    <MailOutlined />
  ),
  getItem("User", "sub2", <UserOutlined />, [
    getItem("Tom", "5"),
    getItem("Bill", "6"),
    getItem("Alex", "7"),
  ]),
  getItem("Team", "sub3", <TeamOutlined />, [
    getItem("Team 1", "8"),
    getItem("Team 2", "9"),
  ]),
  getItem(
    <NavLink to="/app/connections">Connections</NavLink>,
    "10",
    <DatabaseOutlined />
  ),
  getItem("Support", "11", <WechatOutlined />, undefined, {
    marginTop: "40px",
  }),
  getItem("Settings", "12", <SettingOutlined />),
];

const App: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const [openLogin, setOpenLogin] = useState(false);
  const [entitiesUsers, setEntities] = useState([]);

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

  React.useEffect(() => {
    axios.get("https://acit.by/api/v1/entities_types/get", { withCredentials: true }).then((data) => {
      setEntities(data.data.users);
      console.log(data.data.users);
    });
  }, []);

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider
        collapsible
        collapsed={collapsed}
        onCollapse={(value) => setCollapsed(value)}
      >
        <div className="logo" />
        <Menu
          // defaultOpenKeys={["1"]}
          theme="dark"
          // defaultSelectedKeys={["1"]}
          mode="inline"
          items={items}
        />
      </Sider>
      <Layout className="site-layout">
        <Header
          className="site-layout-background"
          style={{
            padding: 0,
            alignItems: "center",
            boxShadow: "0px 6px 16px -3px rgba(34, 60, 80, 0.28)",
          }}
        >
          <Row>
            <Col span={15}>
              <NavLink to="/">
                {" "}
                <Button type="link">Home</Button>{" "}
              </NavLink>
            </Col>
            <Col span={9} style={{ textAlign: "end" }}>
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
        <Content style={{ margin: "0 16px" }}>
          <Breadcrumb style={{ margin: "16px 0" }}>
            <Breadcrumb.Item>Home</Breadcrumb.Item>
            <Breadcrumb.Item>{location.pathname.slice(5)}</Breadcrumb.Item>
          </Breadcrumb>
          <Routes>
            <Route path="/" element={<Navigate to="/app" />} />
            <Route
              path="/app/dashboard/:id"
              element={<Dashboard users={entitiesUsers} />}
            />
                        <Route
              path="/app/dashboard"
              element={<Dashboard users={entitiesUsers} />}
            />
            <Route
              path="/app/login"
              element={<LoginForm isModalOpen={openLogin} />}
            />
            <Route
              path="/app/players"
              element={<Players users={entitiesUsers} />}
            />
            <Route path="/app/players-manager" element={<ManagerPlayers />} />
            <Route path="/app/groups" element={<Groups />} />
            <Route path="/app/statistics" element={<Massmail />} />
            <Route path="/app/connections" element={<Connections />} />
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
