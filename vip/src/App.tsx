import React, { useState } from "react";
import {
  DesktopOutlined,
  FileOutlined,
  PieChartOutlined,
  TeamOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { Col, Divider, MenuProps, Row } from "antd";
import { Breadcrumb, Layout, Menu, Avatar } from "antd";
import { Button } from "antd";
import { PageHeader } from "antd";
import {
  Navigate,
  NavLink,
  Route,
  Router,
  RouterProvider,
  Routes,
} from "react-router-dom";
import EmpytPage from "./components/EmptyPage";
import Groups from "./components/Groups";

const { Header, Content, Footer, Sider } = Layout;

type MenuItem = Required<MenuProps>["items"][number];

function getItem(
  label: React.ReactNode,
  key: React.Key,
  icon?: React.ReactNode,
  children?: MenuItem[] // выпадающие менюшки
): MenuItem {
  return {
    key,
    icon,
    children,
    label,
  } as MenuItem;
}

const items: MenuItem[] = [
  getItem(<NavLink to="/">"EmptyPage"</NavLink>, "1", <PieChartOutlined />),
  getItem(
    <NavLink to="/app/groups">"Groups"</NavLink>,
    "2",
    <DesktopOutlined />
  ),
  getItem("User", "sub1", <UserOutlined />, [
    getItem("Tom", "3"),
    getItem("Bill", "4"),
    getItem("Alex", "5"),
  ]),
  getItem("Team", "sub2", <TeamOutlined />, [
    getItem("Team 1", "6"),
    getItem("Team 2", "8"),
  ]),
  getItem("Files", "9", <FileOutlined />),
];

const App: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider
        collapsible
        collapsed={collapsed}
        onCollapse={(value) => setCollapsed(value)}
      >
        <div className="logo"></div>
        <Menu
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
              <Button type="link">Home</Button>
            </Col>
            <Col span={4}>
              <Avatar
                style={{
                  color: "#f56a00",
                  backgroundColor: "#fde3cf",
                  margin: "0 20px",
                }}
                size={40}
              >
                Сергей
              </Avatar>
              <Button type="link">Logout</Button>
            </Col>
          </Row>
        </Header>
        <Content style={{ margin: "0 16px" }}>
          <Breadcrumb style={{ margin: "16px 0" }}>
            <Breadcrumb.Item>User</Breadcrumb.Item>
            <Breadcrumb.Item>Bill</Breadcrumb.Item>
          </Breadcrumb>
          {/* <div
            className="site-layout-background"
            style={{ padding: 24, minHeight: 360 }}
          >
            Bill is a cat.
          </div> */}

          <Routes>
            <Route path="/" element={<Navigate to="/app" />} />
            <Route path="/app//*" element={<EmpytPage />} />

            <Route path="/app/groups" element={<Groups />} />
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
