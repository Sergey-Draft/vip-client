/* eslint-disable react/prop-types */
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";
import { Select } from "antd";

import "./SelectComponent.scss";

interface OptionsType {
  value: string;
  label: string;
}
interface SelectComponentType {
  options: OptionsType[];
  defaultValue: string;
  onChange: (value: string) => void;
  className?: string;
}

const SelectComponent = ({
  options,
  defaultValue,
  onChange,
  className,
}: SelectComponentType) => (
  <Select
    defaultValue={defaultValue}
    style={{ width: 200 }}
    onChange={onChange}
    options={options}
  />
);

SelectComponent.defaultProps = {
  className: "select",
};

export default SelectComponent;
