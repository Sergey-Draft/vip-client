/* eslint-disable import/no-extraneous-dependencies */
import React from "react";

import { Layout } from "antd";

import AppRoutes from "./routes/Routes";
import { setAuthToken } from "./configs/axiosConfigDefault";
import SideBar from "./components/SideBar/SideBar";
import AppFooter from "./components/Footer/Footer";
import AppHeader from "./components/Header/Header";
import Breadcrumbs from "./components/Breadcrumb/Breadcrumbs";

const { Content } = Layout;

const App: React.FC = () => {
  // check jwt token and set it to Axios default config
  const token = localStorage.getItem("jwt");
  if (token) {
    setAuthToken(token);
  }

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <SideBar />
      <Layout className="site-layout">
        <AppHeader />
        <Content style={{ margin: "0 16px" }}>
          <Breadcrumbs />
          <AppRoutes />
        </Content>
        <AppFooter />
      </Layout>
    </Layout>
  );
};

export default App;
