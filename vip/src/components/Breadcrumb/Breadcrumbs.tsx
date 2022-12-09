/* eslint-disable react/no-unused-prop-types */
import {Breadcrumb, } from "antd";
import React from "react";
import { useLocation } from "react-router-dom";


const Breadcrumbs = () => {

    const location = useLocation();

    return (
        <Breadcrumb style={{ margin: "16px 0" }}>
        <Breadcrumb.Item>Home</Breadcrumb.Item>
        <Breadcrumb.Item>{location.pathname.slice(5)}</Breadcrumb.Item>
      </Breadcrumb>
    )
}
export default Breadcrumbs;