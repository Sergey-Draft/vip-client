import React, { useEffect, useState } from "react";
import Title from "antd/es/typography/Title";
import { Button, Input, Popconfirm, Table } from "antd";
import { ColumnsType } from "antd/es/table";
import { DeleteOutlined } from "@ant-design/icons";
import { useDispatch } from "react-redux";
import { AnyAction } from "redux";
import { ThunkDispatch } from "redux-thunk";
import SelectComponent from "../../components/SelectComponent/SelectComponent";
import ModalDelete from "../../components/ModalDelete/ModalDelete";
import { AppStateType } from "../../redux/store";
import { useTypedSelector } from "../../hooks/useTypedSelector";
import {
  addUsers,
  getUsers,
} from "../../redux/action-creators/managementUsers";
import { fetchEntitiesRole } from "../../redux/action-creators/entities";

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
  const [selectCasino, setSelectCasino] = useState<any>("");
  const [selectRole, setSelectRole] = useState<any>({ value: "", label: "" });
  const [isModalDelete, setIsModalDelete] = useState<boolean>(false);

  console.log("isModalDelete", isModalDelete);

  const { users } = useTypedSelector((state) => state.managementUsers);
  const { roles } = useTypedSelector((state) => state.unique);

  const newRoles = roles.map((role) => ({
    value: role.value,
    label: role.label.charAt(0).toUpperCase() + role.label.slice(1),
  }));

  console.log("roles", roles);
  console.log("users", users);

  const dispatch: ThunkDispatch<AppStateType, never, AnyAction> = useDispatch();

  useEffect(() => {
    dispatch(getUsers());
    dispatch(fetchEntitiesRole());
  }, []);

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

  // const onDeleteUser = (record: any) => {
  //   console.log("record", record.user_id);
  // };

  const openModalDelete = (record: any) => {
    console.log("Open modal");
    // setIsModalDelete(!isModalDelete);
    // setIsModalDelete(true)
    setIsModalDelete((prev) => !prev);
  };

  const columns: ColumnsType<ListUsersType> = [
    {
      title: "User name",
      dataIndex: "name",
    },
    {
      title: "User email",
      dataIndex: "user_email",
    },
    {
      title: "Casino",
      dataIndex: "user_casino",
    },
    {
      title: "User role",
      dataIndex: "user_role",
      render: (record) => {
        if (record === "admin") {
          return "Admin";
        }
        if (record === "support") {
          return "VIP support";
        }
        if (record === "guest") {
          return "Guest";
        }
        return record;
      },
    },
    {
      title: "Actions",
      render: (record) => (
        <DeleteOutlined
          style={{ color: "red", marginLeft: "10px" }}
          onClick={() => openModalDelete(record)}
        />
        // <Popconfirm
        //   title="Sure to delete?"
        //   onConfirm={() => onDeleteUser(record)}
        // >
        //   <DeleteOutlined style={{ color: "red", marginLeft: "10px" }} onClick={openModalDelete}/>
        // </Popconfirm>
      ),
    },
  ];

  const handleSelectRoleChange = (value: any, label: any) => {
    setSelectRole({ value, label });
    console.log(value, label);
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

  // {name: "Julia",  user_email: "julia.@gmail.com",  user_casino: "Forcedrop", user_role: "Admin", user_role_id: “123“}

  const handleClick = () => {
    const infoAboutUser = {
      name: inputName,
      user_email: inputEmail,
      user_casino: selectCasino.value,
      user_role: selectRole.label.label,
      user_role_id: selectRole.value,
    };
    dispatch(addUsers(infoAboutUser));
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
          justifyContent: "start",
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
          options={newRoles}
          disabled={false}
          defaultValue="Choose role"
          onChange={handleSelectRoleChange}
          className="select"
        />
        <Button type="primary" onClick={handleClick}>
          Add user
        </Button>
      </div>
      <Table
        columns={columns}
        dataSource={users}
        scroll={{ y: "70vh" }}
        rowKey="user_id"
        pagination={false}
        size="middle"
        style={{ marginTop: "40px" }}
      />
      {/* <ModalDelete isModalDelete={isModalDelete} /> */}
      {isModalDelete && <ModalDelete />}
    </>
  );
};
export default ManagementUsers;

// const listUsers = [
//   {
//     user_id: "1",
//     userName: "Julia",
//     userEmail: "julia.@gmail.com",
//     selectCasino: "Forcedrop",
//     selectRole: "Admin",
//   },
//   {
//     user_id: "2",
//     userName: "John",
//     userEmail: "john.@gmail.com",
//     selectCasino: "Forcedrop",
//     selectRole: "Admin",
//   },
//   {
//     user_id: "3",
//     userName: "Piotr",
//     userEmail: "piotr.@gmail.com",
//     selectCasino: "Forcedrop",
//     selectRole: "VIP host",
//   },
// ];
