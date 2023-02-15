/* eslint-disable import/no-extraneous-dependencies */
import React, { useState, useEffect } from "react";

import { Layout } from "antd";

import AppRoutes from "./routes/Routes";
import { setAuthToken } from "./configs/axiosConfigDefault";
import SideBar from "./components/SideBar/SideBar";

import AppHeader from "./components/Header/Header";
import Breadcrumbs from "./components/Breadcrumb/Breadcrumbs";
import { Context } from "./helpers/Context";
import LandingRoute from "./routes/LandingRoute";

const { Content } = Layout;

const App: React.FC = () => {
  // check jwt token and set it to Axios default config
  const token = localStorage.getItem("jwt");
  if (token) {
    setAuthToken(token);
  }

  const [description, setDescription] = useState<any>(
    localStorage.getItem("description")
  );
  const [context, setContext] = useState({
    userID: null,
    isLandingHide: null,
    // isOpenLogin: false,
  });
  const value = React.useMemo(
    () => ({
      context,
      setContext,
    }),
    [context]
  );

  useEffect(() => {
    setDescription(localStorage.getItem("description"));
    console.log("description", description);
  }, [description]);

  console.log("context", context);

  // useEffect(() => {
  //   setIsLandingOpen(localStorage.getItem("isLanding") || true);
  //   console.log("isLandingOpen >>>>>>>>>>>>>", isLandingOpen);
  // }, [isLandingOpen]);

  // console.log("context >>>", context);

  return (
    <Context.Provider value={value}>
      {!description && <LandingRoute />}
      {(description || context.isLandingHide) && (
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
      )}
    </Context.Provider>
  );
};

export default App;

// <Context.Provider value={value}>
//   {isLandingOpen === true && <AppRoutes />}
//   {isLandingOpen === "false" && (
//     <Layout style={{ minHeight: "100vh" }}>
//       <SideBar />
//       <Layout className="site-layout">
//         <AppHeader />
//         <Content style={{ margin: "0 16px" }}>
//           <Breadcrumbs />
//           <AppRoutes />
//         </Content>
//       </Layout>
//     </Layout>
//   )}
// </Context.Provider>
// <Context.Provider value={value}>
//   <LandingRoute />
// </Context.Provider>
