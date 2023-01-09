import React, { useState } from "react";
import Title from "antd/es/typography/Title";
import { Button, Input } from "antd";
import SelectComponent from "../../components/SelectComponent/SelectComponent";

const ManagementUsers = () => {
  const [inputName, setInputName] = useState<string>("");
  const [inputEmail, setInputEmail] = useState<any>("");
  const [selectCasino, setSelectCasino] = useState<string>("");
  const [selectRole, setSelectRole] = useState<string>("");

  console.log("select ", selectCasino, selectRole);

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
    const infoAboutUser = {
      userName: inputName,
      userEmail: inputEmail,
      selectCasino: selectCasino.value,
      selectRole: selectRole.value,
    };
    console.log("infoAboutUser", infoAboutUser);
  };

  return (
    <>
      <Title level={4} style={{ margin: "10px" }}>
        Add new user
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
          placeholder="Enter the name"
          name={inputName}
          onChange={handleNameInputChange}
          style={{ width: 200 }}
        />
        <Input
          placeholder="Enter the email"
          name={inputEmail}
          onChange={handleEmailInputChange}
          style={{ width: 200 }}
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
