/* eslint-disable react-hooks/rules-of-hooks */
import React, { useState, useEffect } from "react";
import {
  Button,
  Input,
  Modal,
  Popconfirm,
  // Select,
  Table,
  // Tag,
  Typography,
} from "antd";
import { ColumnsType } from "antd/es/table";
import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import { ThunkDispatch } from "redux-thunk";
import { useDispatch } from "react-redux";
import { AnyAction } from "redux";
import { useTypedSelector } from "../../hooks/useTypedSelector";
import { AppStateType } from "../../redux/store";
import { fetchUsers } from "../../redux/action-creators/user";

const ManagerPlayers: React.FC = () => {
  interface DataType {
    id: React.Key | undefined;
    username: string;
    name: string;
    email: string;
    address: {
      street: string;
      suite: string;
      city: string;
      zipcode: string;
      geo: {
        lat: string;
        lng: string;
      };
      phone: string;
      website: string;
    };
    company: {
      name: string;
      catchPhrase: string;
      bs: string;
    };
  }

  const initialDataType = {
    id: "",
    username: "",
    name: "",
    email: "",
    address: {
      street: "",
      suite: "",
      city: "",
      zipcode: "",
      geo: {
        lat: "",
        lng: "",
      },
      phone: "",
      website: "",
    },
    company: {
      name: "",
      catchPhrase: "",
      bs: "",
    },
  };

  const { Title } = Typography;

  const { users, error, loading } = useTypedSelector((state) => state.user);

  const dispatch: ThunkDispatch<AppStateType, never, AnyAction> = useDispatch();

  const [data, setData] = useState<DataType[]>([]);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [editingPlayer, setEditingPlayer] = useState<DataType>(initialDataType);

  console.log("data HOSTED", data);

  useEffect(() => {
    dispatch(fetchUsers());
  }, []);

  useEffect(() => {
    setData(users);
  }, [users]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  // const handleChange = (value: string) => {
  //   console.log(`selected ${value}`);
  // };

  const onDeletePlayer = (record: { id: number }) => {
    setData((prev) => prev.filter((players) => players.id !== record.id));
  };

  const onEditPlayer = (record: any) => {
    setIsEditing(true);
    setEditingPlayer({ ...record });
  };

  const columns: ColumnsType<DataType> = [
    {
      title: "ID",
      dataIndex: "id",
      sorter: true,
      fixed: "left",
    },
    // {
    //   title: "Name",
    //   dataIndex: "name",
    //   render: (text: string) => <span key={text.length}>{text}</span>,
    // },
    // {
    //   title: "Username",
    //   dataIndex: "username",
    //   render: (text: string) => <span key={text.length}>{text}</span>,
    // },
    {
      title: "Email",
      dataIndex: "email",
    },
    Table.EXPAND_COLUMN,
    {
      title: "Address",
      dataIndex: "address",
      render: (address) => address.city,
    },
    // {
    //   title: "Status",
    //   dataIndex: "website",
    //   render: (website: string) => {
    //     const color = website.length % 2 ? "#6967e7" : "green";
    //     const status = website.length % 2 ? "In progress" : "VIP";
    //     return (
    //       <Tag color={color} key={website.length}>
    //         {status}
    //       </Tag>
    //     );
    //   },
    // },
    // {
    //   title: "Assign a host",
    //   render: () => (
    //     <Select
    //       defaultValue="lucy"
    //       style={{ width: 120 }}
    //       onChange={handleChange}
    //       options={[
    //         {
    //           value: "jack",
    //           label: "Jack",
    //         },
    //         {
    //           value: "lucy",
    //           label: "Lucy",
    //         },
    //       ]}
    //     />
    //   ),
    // },
    {
      title: "Comment",
      dataIndex: "name",
    },
    {
      title: "Send message",
      render: () => (
        <Button type="primary" size="small">
          Send e-mail
        </Button>
      ),
    },
    {
      title: "Actions",
      render: (record) => (
        <>
          <EditOutlined
            onClick={() => {
              onEditPlayer(record);
            }}
          />
          <Popconfirm
            title="Sure to delete?"
            onConfirm={() => onDeletePlayer(record)}
          >
            <DeleteOutlined style={{ color: "red", marginLeft: "10px" }} />
          </Popconfirm>
        </>
      ),
    },
  ];

  const onChange = (sorter: any) => {
    console.log("params", sorter);
  };

  // rowSelection object indicates the need for row selection
  const rowSelection = {
    onChange: (selectedRowKeys: React.Key[], selectedRows: DataType[]) => {
      console.log(
        `selectedRowKeys: ${selectedRowKeys}`,
        "selectedRows: ",
        selectedRows
      );
    },
  };

  const resetEditing = () => {
    setIsEditing(false);
    setEditingPlayer(initialDataType);
  };

  return (
    <>
      <Title level={2}>Manager Alex and his players</Title>
      <Table
        rowSelection={{
          type: "checkbox",
          ...rowSelection,
        }}
        loading={data.length === 0}
        columns={columns}
        dataSource={data}
        expandable={{
          expandedRowRender: (record) => record.company.name,
          // rowExpandable: (record) => record.name !== 'Not Expandable',
        }}
        onChange={onChange}
        scroll={{ y: "70vh" }}
        rowKey="id"
        pagination={false}
        // bordered
        size="middle"
      />
      <Modal
        title="Add comment"
        open={isEditing}
        onCancel={() => {
          resetEditing();
        }}
        okText="Save changes"
        onOk={() => {
          setData((prev) =>
            prev.map((player) => {
              if (player.id === editingPlayer?.id) {
                return editingPlayer;
              }
              return player;
            })
          );
          resetEditing();
        }}
      >
        <Input
          value={editingPlayer?.name}
          onChange={(e) => {
            setEditingPlayer((prev) => ({
              ...prev,
              name: e.target.value,
            }));
          }}
        />
        {/* <Input
          value={editingPlayer?.username}
          onChange={(e) => {
            setEditingPlayer((prev) => ({
              ...prev,
              username: e.target.value,
            }));
          }}
        />
        <Input
          value={editingPlayer?.email}
          onChange={(e) => {
            setEditingPlayer((prev) => ({
              ...prev,
              email: e.target.value,
            }));
          }}
        /> */}
      </Modal>
    </>
  );
};

export default ManagerPlayers;
