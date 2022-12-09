import { Spin } from "antd";
import React from "react";



const Spinner = () =>       <div
style={{
  height: "100vh",
  width: "100vw",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
}}
>
<Spin size="large" />
</div>


export default Spinner;