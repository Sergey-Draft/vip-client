/* eslint-disable import/no-extraneous-dependencies */
import React from "react";

import { Layout } from "antd";

import { useDispatch } from "react-redux";
import { ThunkDispatch } from "redux-thunk";
import { AnyAction } from "redux";
import { fetchEntities } from "./redux/action-creators/entities";
import { AppStateType } from "./redux/store";
import isLoggedIn from "./helpers/isLoggedIn";
import { useTypedSelector } from "./hooks/useTypedSelector";
import AppRoutes from "./routes/Routes";
import { setAuthToken } from "./configs/axiosConfigDefault";
import SideBar from "./components/SideBar/SideBar";
import AppFooter from "./components/Footer/Footer";
import Spinner from "./components/Spinner/Spinner";
import AppHeader from "./components/Header/Header";
import Breadcrumbs from "./components/Breadcrumb/Breadcrumbs";

const { Content } = Layout;

const App: React.FC = () => {
  // check jwt token and set it to Axios default config
  const token = localStorage.getItem("jwt");
  if (token) {
    setAuthToken(token);
  }

  const dispatch: ThunkDispatch<AppStateType, never, AnyAction> = useDispatch();
  const { managers, loading, error } = useTypedSelector(
    (state) => state.unique
  );

  React.useEffect(() => {
    if (isLoggedIn()) {
      dispatch(fetchEntities());
    }
  }, [isLoggedIn()]);

  // if (loading) return <Spinner />;
  // if(error) {
  //   return <h1>{error} <Button onClick={() => navigate(0)  } >Reload</Button> </h1>

  // }

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <SideBar />
      <Layout className="site-layout">
        <AppHeader />
        <Content style={{ margin: "0 16px" }}>
          <Breadcrumbs />
          <AppRoutes managers={managers} />
        </Content>
        <AppFooter />
      </Layout>
    </Layout>
  );
};

export default App;
