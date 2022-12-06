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
  onChange: (value: string) => void;
}

const SelectComponent = ({
  options,
  defaultValue,
  onChange,
}: SelectComponentType) => (
  <Select
    defaultValue={defaultValue}
    style={{ width: 200 }}
    onChange={onChange}
    options={options}
  />
);

export default SelectComponent;
