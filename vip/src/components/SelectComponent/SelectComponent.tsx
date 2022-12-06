/* eslint-disable react/prop-types */
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";
import { Select } from "antd";

interface OptionsType {
  value: string;
  label: string;
}
interface SelectComponentType {
  options: OptionsType[];
  defaultValue: string;
}

const SelectComponent = ({ options, defaultValue }: SelectComponentType) => {
  const handleChange = (value: string) => {
    console.log(`SELECT COMPONENT`);
    // console.log(`selected ${value}`);
    // onChange(`selected ${value}`);
  };

  return (
    <Select
      defaultValue={defaultValue}
      style={{ width: 200 }}
      onChange={handleChange}
      options={options}
    />
  );
};

export default SelectComponent;
