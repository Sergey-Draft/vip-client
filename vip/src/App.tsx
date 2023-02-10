/* eslint-disable import/no-extraneous-dependencies */
import React from "react";

import { Layout } from "antd";

import AppRoutes from "./routes/Routes";
import { setAuthToken } from "./configs/axiosConfigDefault";
import SideBar from "./components/SideBar/SideBar";
import AppFooter from "./components/Footer/Footer";
import AppHeader from "./components/Header/Header";
import Breadcrumbs from "./components/Breadcrumb/Breadcrumbs";
import { Context } from "./helpers/Context";
import MainPage from "./views/MainPage/MainPage";
import LandingRoute from "./routes/LandingRoute";

const { Content } = Layout;

const App: React.FC = () => {
  // check jwt token and set it to Axios default config
  const token = localStorage.getItem("jwt");
  if (token) {
    setAuthToken(token);
  }

  const [context, setContext] = React.useState({
    userID: null,
    landing: true,
  });
  const value = React.useMemo(
    () => ({
      context,
      setContext,
    }),
    [context]
  );

  // const landing = true;

  return (
    <Context.Provider value={value}>
      {value.context.landing ? (
        <LandingRoute />
      ) : (
        <Layout style={{ minHeight: "100vh" }}>
          <SideBar />
          <Layout className="site-layout">
            <AppHeader />
            <Content style={{ margin: "0 16px" }}>
              <Breadcrumbs />
              <AppRoutes />
            </Content>
          </Layout>
        </Layout>
      )}
    </Context.Provider>
    // <Context.Provider value={value}>
    //   {/* <LandingRoute /> */}
    //   <Layout style={{ minHeight: "100vh" }}>
    //     <SideBar />
    //     <Layout className="site-layout">
    //       <AppHeader />
    //       <Content style={{ margin: "0 16px" }}>
    //         <Breadcrumbs />
    //         <AppRoutes />
    //       </Content>
    //       {/* <AppFooter /> */}
    //     </Layout>
    //   </Layout>
    // </Context.Provider>
  );
};

export default App;
