import React from "react";

import {
  SettingOutlined,
  TeamOutlined,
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
  getItem(
    <NavLink to="/app/message-sender">Messages</NavLink>,
    "4",
    <MailOutlined />
  ),
  getItem(
    <NavLink to="/app/connections">Connections</NavLink>,
    "10",
    <DatabaseOutlined />
  ),
  // getItem("Support", "11", <WechatOutlined />, undefined, {
  //   marginTop: "40px", disabled: true
  // }),
  // getItem("Settings", "12", <SettingOutlined />), 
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
