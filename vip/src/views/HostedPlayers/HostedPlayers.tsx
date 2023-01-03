/* eslint-disable react-hooks/rules-of-hooks */
import React, { useState, useEffect } from "react";
import "./HostedPlayers.scss";
import {
  Button,
  Divider,
  Input,
  Modal,
  Popconfirm,
  Table,
  Typography,
} from "antd";
import { ColumnsType } from "antd/es/table";
import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import { ThunkDispatch } from "redux-thunk";
import { useDispatch } from "react-redux";
import { AnyAction } from "redux";
import { useNavigate } from "react-router-dom";
import { useTypedSelector } from "../../hooks/useTypedSelector";
import { AppStateType } from "../../redux/store";
import Spinner from "../../components/Spinner/Spinner";
import PersonalKPI2 from "../../components/personalKPI/personalKPI";
import { fetchHostedUsers } from "../../redux/action-creators/user";

const HostedPlayers: React.FC = () => {
  // console.log('RENDERED')

  interface DataType {
    user_id: React.Key;
    last_purchase_date: string;
    all_deposit: number;
    last_30_days_revenue: number;
    comment: string;
  }

  const initialDataType = {
    user_id: null as unknown as number,
    last_purchase_date: "",
    all_deposit: null as unknown as number,
    last_30_days_revenue: null as unknown as number,
    comment: "",
  };

  const { Title } = Typography;

  const { hosted, error, loading } = useTypedSelector(
    (state) => state.hostedPlayers
  );
  const navigate = useNavigate();

  const dispatch: ThunkDispatch<AppStateType, never, AnyAction> = useDispatch();

  const [data, setData] = useState<DataType[]>([]);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [editingPlayer, setEditingPlayer] = useState<DataType>(initialDataType);

  const [kpiToggle, setKPIToggle] = React.useState(false);
  const [rowData, setRowData] = React.useState({});

  const handleShowKPI = () => {
    setKPIToggle(!kpiToggle);
    console.log("show KPI?", kpiToggle);
  };

  // useEffect(() => {
  //   if (hosted.length === 0) {
  //     dispatch(fetchHostedUsers());
  //   }
  // }, []);
  useEffect(() => {
    dispatch(fetchHostedUsers());
  }, []);

  useEffect(() => {
    setData(hosted);
  }, [hosted]);

  if (loading) {
    return <Spinner />;
  }

  if (error) {
    return <div>{error}</div>;
  }

  // const handleChange = (value: string) => {
  //   console.log(`selected ${value}`);
  // };

  const onDeletePlayer = (record: { user_id: number }) => {
    setData((prev) =>
      prev.filter((players) => players.user_id !== record.user_id)
    );
  };

  const onEditPlayer = (record: any) => {
    setIsEditing(true);
    setEditingPlayer({ ...record });
  };

  const handleSendMessage = (record: any) => {
    navigate(`/app/message-sender/${record.user_id}`, {
      replace: true,
      state: record,
    });
  };

  const columns: ColumnsType<DataType> = [
    {
      title: "ID",
      dataIndex: "user_id",
      sorter: true,
    },
    {
      title: "all deposit",
      dataIndex: "all_deposit",
      width: "fit-content",
      sorter: (a, b) => a.last_30_days_revenue - b.last_30_days_revenue,
      defaultSortOrder: "descend",
    },

    {
      title: "last 30 days revenue",
      width: "fit-content",
      dataIndex: "last_30_days_revenue",
      sorter: (a, b) => a.last_30_days_revenue - b.last_30_days_revenue,
      defaultSortOrder: "descend",
    },
    {
      title: "last purchase date",
      dataIndex: "last_purchase_date",
      sorter: (a: any, b: any) =>
        new Date(a.last_purchase_date).getTime() -
        new Date(b.last_purchase_date).getTime(),
      defaultSortOrder: "descend",
      // render: (record) =>
      //   moment(record.slice(0, 19)).fromNow(),
    },
    {
      title: "Comment",
      dataIndex: "name",
    },
    {
      title: "Send message",
      render: (record) => (
        <Button
          type="primary"
          size="small"
          onClick={() => {
            handleSendMessage(record);
          }}
        >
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

  const nickName = JSON.parse(
    localStorage.getItem("acrm-vip-user") || "noname"
  );

  return (
    <>
      <Title level={2}>Hello, {nickName}</Title>
      <Button block onClick={handleShowKPI}>
        {" "}
        {kpiToggle ? "Hide" : "Show"} hosted players information
      </Button>
      <div
        className={
          kpiToggle
            ? "kpi_wrapper personal_kpi-show"
            : "kpi_wrapper personal_kpi-hide"
        }
      >
        <PersonalKPI2 />
      </div>
      <Divider style={{ marginTop: "6%" }} plain>
        Hosted Players
      </Divider>
      <Table
        rowSelection={{
          type: "checkbox",
          ...rowSelection,
        }}
        onRow={(record, rowIndex) => ({
          onClick: (event) => {
            console.log(record, event);
            setRowData(record);
          },
        })}
        loading={data.length === 0}
        columns={columns}
        dataSource={data}
        onChange={onChange}
        scroll={{ y: "70vh" }}
        rowKey="user_id"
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
              if (player.user_id === editingPlayer?.user_id) {
                return editingPlayer;
              }
              return player;
            })
          );
          resetEditing();
        }}
      >
        <Input
          value={editingPlayer?.user_id}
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

export default React.memo(HostedPlayers);
