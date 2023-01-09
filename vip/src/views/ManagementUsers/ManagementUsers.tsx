import React, { useState } from "react";
import Title from "antd/es/typography/Title";
import { Button, Input, Table } from "antd";
import { ColumnsType } from "antd/es/table";
import SelectComponent from "../../components/SelectComponent/SelectComponent";

interface ListUsersType {
  user_id: string;
  userName: string;
  userEmail: string;
  selectCasino: string;
  selectRole: string;
}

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

  const listUsers = [
    {
      user_id: "1",
      userName: "Julia",
      userEmail: "julia.@gmail.com",
      selectCasino: "Forcedrop",
      selectRole: "Admin",
    },
    {
      user_id: "2",
      userName: "John",
      userEmail: "john.@gmail.com",
      selectCasino: "Forcedrop",
      selectRole: "Admin",
    },
    {
      user_id: "3",
      userName: "Piotr",
      userEmail: "piotr.@gmail.com",
      selectCasino: "Forcedrop",
      selectRole: "VIP host",
    },
  ];

  const columns: ColumnsType<ListUsersType> = [
    {
      title: "User name",
      dataIndex: "userName",
    },
    {
      title: "User email",
      dataIndex: "userEmail",
    },
    {
      title: "Casino",
      dataIndex: "selectCasino",
    },
    {
      title: "User role",
      dataIndex: "selectRole",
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
      <Table
        columns={columns}
        dataSource={listUsers}
        scroll={{ y: "70vh" }}
        rowKey="user_id"
        pagination={false}
        size="middle"
        style={{ marginTop: "40px" }}
      />
    </>
  );
};
export default ManagementUsers;
