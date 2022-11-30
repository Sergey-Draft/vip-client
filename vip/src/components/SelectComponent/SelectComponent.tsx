/* eslint-disable react/prop-types */
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";
import { Select } from "antd";

const SelectComponent = ({ onChange }) => {
  const handleChange = (value: string) => {
    console.log(`SELECT COMPONENT`);
    // console.log(`selected ${value}`);
    // onChange(`selected ${value}`);
  };

  return (
    <Select
      defaultValue="choose database"
      style={{ width: 200 }}
      onChange={handleChange}
      options={[
        {
          value: "clickHouse",
          label: "ClickHouse",
        },
        {
          value: "mariaDB",
          label: "MariaDB",
        },
        {
          value: "Yiminghe",
          label: "yiminghe",
        },
      ]}
    />
  );
};

export default SelectComponent;
