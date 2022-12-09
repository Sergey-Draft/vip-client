/* eslint-disable react/no-unused-prop-types */
import { Button } from "antd";
import { Footer } from "antd/es/layout/layout";
import React from "react";

const AppFooter = () => (
  <Footer style={{ textAlign: "center" }}>
    VIP project <Button type="link">Primary Button</Button>{" "}
  </Footer>
);
export default AppFooter;
