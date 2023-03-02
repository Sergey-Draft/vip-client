import React from "react";
import "./SideBar.scss";

import {
  TeamOutlined,
  MailOutlined,
  HomeOutlined,
  DatabaseOutlined,
  WechatOutlined,
  UserAddOutlined,
} from "@ant-design/icons";
import { Menu, MenuProps } from "antd";
import { NavLink, useLocation } from "react-router-dom";
import Sider from "antd/es/layout/Sider";
import tachyonLogo from "../../assets/icons/tachyon.png";
import vipNexusLogo from "../../assets/icons/icon-vip.png";
import { Context } from "../../helpers/Context";
import UserCheckList from "../UserCheckList/UserCheckList";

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

const SideBar = () => {
  const [collapsed, setCollapsed] = React.useState(false);
  const location = useLocation();
  const { pathname } = location;
  const { context } = React.useContext(Context);
  console.log("context", context);
  // console.log(pathname);

  const items: MenuItem[] = [
    getItem(
      <NavLink to="/app/dashboard">Dashboard</NavLink>,
      "/app/dashboard",
      <HomeOutlined />
    ),
    getItem("Players", "sub1", <TeamOutlined />, [
      getItem(
        <NavLink to="/app/players">All Players</NavLink>,
        "/app/players",
        <TeamOutlined />
      ),
      getItem(
        <NavLink to="/app/players-manager">Hosted</NavLink>,
        "/app/players-manager",
        <TeamOutlined />
      ),
    ]),
    getItem(
      <NavLink to="/app/message-sender">User Stories</NavLink>,
      !context.userID
        ? "/app/message-sender"
        : `/app/message-sender/${context.userID}`,
      <WechatOutlined />
    ),
    getItem(
      <NavLink to="/app/connections">Connections</NavLink>,
      "/app/connections",
      <DatabaseOutlined />
    ),
    getItem(
      <NavLink to="/app/management">Users management</NavLink>,
      "/app/management",
      <UserAddOutlined />
    ),
  ];

  return (
    <Sider
      collapsible
      collapsed={collapsed}
      onCollapse={(value) => setCollapsed(value)}
    >
      <div className="logo-icon">
        <img src={vipNexusLogo} alt="vip-nexus-logo" />{" "}
      </div>
      <Menu
        selectedKeys={[pathname]}
        theme="dark"
        // defaultSelectedKeys={["1"]}
        mode="inline"
        items={items}
      />
      <UserCheckList />
    </Sider>
  );
};

export default SideBar;
