import React from "react";
import ReactDOM from "react-dom/client";
import "./index.scss";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "./redux/store";
import App from "./App";
import LoginForm from "./components/LoginForm/LoginForm";
import isLoggedIn from "./helpers/isLoggedIn";


const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);
root.render(
  
  <Provider store={store}>
    <BrowserRouter>
    {/* {isLoggedIn()}? */}
      <App />
  {/* <LoginForm /> */}
    </BrowserRouter>
  </Provider> 
);
