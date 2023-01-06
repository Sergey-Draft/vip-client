import React, { useState } from "react";
import Title from "antd/es/typography/Title";
import { Button, Input } from "antd";
import SelectComponent from "../../components/SelectComponent/SelectComponent";

const ManagementUsers = () => {
  const [inputName, setInputName] = useState<string>("");
  const [inputEmail, setInputEmail] = useState<any>("");
  const [selectCasino, setSelectCasino] = useState<string>("");
  const [selectRole, setSelectRole] = useState<string>("");

  const listCustomers = [
    {
      value: "Forcedrop",
      label: "Forcedrop",
    },
  ];

  const listRoles = [
    {
      value: "Admin",
      label: "Admin",
    },
    {
      value: "VIP support",
      label: "VIP support",
    },
  ];

  const handleSelectRoleChange = (value: any, label: any) => {
    setSelectRole(label);
  };

  const handleSelectCasinoChange = (value: any, label: any) => {
    setSelectCasino(label);
  };

  const handleNameInputChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setInputName(event.target.value);
  };

  const handleEmailInputChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setInputEmail(event.target.value);
  };

  const handleClick = () => {
    console.log("CREATE NEW USER");
  };

  return (
    <>
      <Title level={4} style={{ margin: "10px" }}>
        List of connections
      </Title>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "20px",
        }}
      >
        <Input
          placeholder="Basic usage"
          name={inputName}
          onChange={handleNameInputChange}
        />
        <Input
          placeholder="Basic usage"
          name={inputEmail}
          onChange={handleEmailInputChange}
        />
        <SelectComponent
          options={listCustomers}
          disabled={false}
          defaultValue="Choose casino"
          onChange={handleSelectCasinoChange}
        />
        <SelectComponent
          options={listRoles}
          disabled={false}
          defaultValue="Choose role"
          onChange={handleSelectRoleChange}
          className="select"
        />
        <Button type="primary" onClick={handleClick}>
          Add connection
        </Button>
      </div>
    </>
  );
};
export default ManagementUsers;
