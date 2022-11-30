import React from "react";
import Title from "antd/es/typography/Title";
import SelectComponent from "../SelectComponent/SelectComponent";

const Connection = () => {
  const onChange = (value: string) => {
    onChange(`selected ${value}`);
  };

  return (
    <>
      <Title level={4}>Select your database</Title>
      <Title level={5}>
        Create new database connection. Find your database driver in the list
        below
      </Title>
      <SelectComponent onChange={onChange} />
    </>
  );
};

export default Connection;
