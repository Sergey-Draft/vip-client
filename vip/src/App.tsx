/* eslint-disable import/no-extraneous-dependencies */
import React, { useState } from "react";
import { Layout } from "antd";
import AppRoutes from "./routes/Routes";
import { setAuthToken } from "./configs/axiosConfigDefault";
import SideBar from "./components/SideBar/SideBar";
import AppHeader from "./components/Header/Header";
import Breadcrumbs from "./components/Breadcrumb/Breadcrumbs";
import { Context } from "./helpers/Context";

const { Content } = Layout;

const App: React.FC = () => {
  // check jwt token and set it to Axios default config
  const token = localStorage.getItem("jwt");
  if (token) {
    setAuthToken(token);
  }

  const [context, setContext] = useState({
    userID: null,
    isLandingHide: null,
  });
  const value = React.useMemo(
    () => ({
      context,
      setContext,
    }),
    [context]
  );

  return (
    <Context.Provider value={value}>
        <Layout style={{ minHeight: "100vh" }}>
          <SideBar />
          <Layout className="site-layout">
            <AppHeader />
            <Content style={{ margin: "0 16px" }}>
              <Breadcrumbs />
              <AppRoutes />
            </Content>
            {/* <AppFooter /> */}
          </Layout>
        </Layout>
      {/* )} */}
    </Context.Provider>
  );
};

export default App;
