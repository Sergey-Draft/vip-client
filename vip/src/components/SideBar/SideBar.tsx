import React from "react";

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
import { Menu, MenuProps } from "antd";
import { NavLink } from "react-router-dom";
import Sider from "antd/es/layout/Sider";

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
  getItem(
    <NavLink to="app/dashboard">Dashboard</NavLink>,
    "1",
    <HomeOutlined />
  ),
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
  // getItem(
  //   <NavLink to="/app/groups">Reports</NavLink>,
  //   "3",
  //   <OrderedListOutlined />
  // ),
  getItem(
    <NavLink to="/app/statistics">Messages</NavLink>,
    "4",
    <MailOutlined />
  ),
  getItem(<NavLink to="/app/users">Users</NavLink>, "5", <UserOutlined />),
  // getItem(
  //   "User",
  //   "sub2",
  //   <UserOutlined />
  //   getItem("Tom", "5"),
  //   getItem("Bill", "6"),
  //   getItem("Alex", "7"),
  // ),
  // getItem("Team", "sub3", <TeamOutlined />, [
  //   getItem("Team 1", "8"),
  //   getItem("Team 2", "9"),
  // ]),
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

const SideBar = () => {
  const [collapsed, setCollapsed] = React.useState(false);

  return (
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
  );
};

export default SideBar;
