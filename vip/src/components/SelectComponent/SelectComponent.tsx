/* eslint-disable react/prop-types */
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";
import { Select } from "antd";

import "./SelectComponent.scss";
import { BaseOptionType, DefaultOptionType } from "antd/es/select";

interface OptionsType {
  value: string;
  label: string;
}
interface SelectComponentType {
  options: OptionsType[] | undefined;
  defaultValue: string;
  onChange: (
    value: string,
    option:
      | BaseOptionType
      | DefaultOptionType
      | (BaseOptionType | DefaultOptionType)[]
  ) => void;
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
