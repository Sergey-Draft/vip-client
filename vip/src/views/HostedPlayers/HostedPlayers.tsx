/* eslint-disable react-hooks/rules-of-hooks */
import React, { useState, useEffect } from "react";
import "./HostedPlayers.scss";
import {
  Badge,
  Button,
  Divider,
  Input,
  Modal,
  Popconfirm,
  Table,
  TableColumnsType,
  Typography,
} from "antd";
import {
  DeleteOutlined,
  EditOutlined,
  MessageOutlined,
} from "@ant-design/icons";
import { ThunkDispatch } from "redux-thunk";
import { useDispatch } from "react-redux";
import { AnyAction } from "redux";
import { useNavigate } from "react-router-dom";
import { useTypedSelector } from "../../hooks/useTypedSelector";
import { AppStateType } from "../../redux/store";
import Spinner from "../../components/Spinner/Spinner";
import PersonalKPI from "../../components/personalKPI/personalKPI";
import { fetchHostedUsers } from "../../redux/action-creators/hostedPlayers";
import { playersApi } from "../../api";

const HostedPlayers: React.FC = () => {
  // console.log('RENDERED')

  interface DataType {
    user_id: React.Key;
    last_purchase_date: string;
    last_play_date: string;
    payment_type: string;
    activity: string;
    total_deposit: number;
    last_30_days_deposits: number;
    last_30_days_withdraw: number;
    avg_purchase_amount_30_day: number;
    avg_bet_amount_7_days: number;
    avg_bets_7_days: number;
    ggr_7_days: number;
    comment: string;
  }

  // interface ExpandedDataType {
  //   last_30_days_deposits: number;
  //   last_30_days_withdraw: number;
  //   avg_purchase_amount_30_day: number;
  //   avg_bet_amount_7_days: number;
  //   avg_bets_7_days: number;
  //   ggr_7_days: number;
  // }

  const initialDataType = {
    user_id: null as unknown as number,
    last_purchase_date: "",
    last_play_date: "",
    payment_type: "",
    activity: "",
    total_deposit: null as unknown as number,
    last_30_days_deposits: null as unknown as number,
    last_30_days_withdraw: null as unknown as number,
    avg_purchase_amount_30_day: null as unknown as number,
    avg_bet_amount_7_days: null as unknown as number,
    avg_bets_7_days: null as unknown as number,
    ggr_7_days: null as unknown as number,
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

  if (
    JSON.stringify(hosted) ===
    JSON.stringify({
      error: "assignment",
    })
  ) {
    return (
      <h3 style={{ textAlign: "center", marginTop: "10%" }}>
        you don&apos;t have hosted players
      </h3>
    );
  }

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

  const columns: TableColumnsType<DataType> = [
    {
      title: "ID",
      dataIndex: "user_id",
      sorter: true,
    },
    {
      title: "Last play",
      dataIndex: "last_play_date",
      width: "fit-content",
      sorter: (a: any, b: any) => a.last_play_date - b.last_play_date,
      defaultSortOrder: "descend",
    },

    {
      title: "last purchase",
      width: "fit-content",
      dataIndex: "last_purchase_date",
      sorter: (a: any, b: any) => a.last_purchase_date - b.last_purchase_date,
      defaultSortOrder: "descend",
    },
    {
      title: "payment type",
      width: "fit-content",
      render: (record) => record.payment_type,
    },
    {
      title: "activity",
      width: "fit-content",
      render: (record) => {
        if (record.activity === "active") {
          return <Badge status="success" text="Active" />;
        }
        return <Badge status="warning" text="Sleep" />;
      },
    },
    {
      title: "total deposit",
      width: "fit-content",
      dataIndex: "total_deposit",
      sorter: (a: any, b: any) => a.total_deposit - b.total_deposit,
      defaultSortOrder: "descend",
    },
    {
      title: "Comment",
      dataIndex: "comment",
      ellipsis: {
        showTitle: true,
      },
    },
    // {
    //   title: "Communication",
    //   render: (record) => (
    //     <Button
    //       type="primary"
    //       size="small"
    //       onClick={() => {
    //         handleSendMessage(record);
    //       }}
    //     >
    //       Communication
    //     </Button>
    //   ),
    // },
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

          <MessageOutlined
            style={{ marginLeft: "10px" }}
            onClick={() => {
              handleSendMessage(record);
            }}
          />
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
        <PersonalKPI />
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
        expandable={{
          // eslint-disable-next-line react/no-unstable-nested-components
          expandedRowRender: (record) => (
            <table className="hosted-table">
              <thead>
                <tr>
                  <th>avg_bet_amount_7_days </th>
                  <th>avg_bets_7_days</th>
                  <th>avg_purchase_amount_30_day</th>
                  <th>ggr_7_days</th>
                  <th>last_30_days_deposits</th>
                  <th>last_30_days_withdraw</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>{record.avg_bet_amount_7_days}</td>
                  <td>{record.avg_bets_7_days}</td>
                  <td>{record.avg_purchase_amount_30_day}</td>
                  <td>{record.ggr_7_days}</td>
                  <td>{record.last_30_days_deposits}</td>
                  <td>{record.last_30_days_withdraw}</td>
                </tr>
              </tbody>
            </table>

            // <ul>
            //   <li> avg_bet_amount_7_days : {record.avg_bet_amount_7_days}</li>
            //   <li> avg_bets_7_days : {record.avg_bets_7_days}</li>
            //   <li>
            //     {" "}
            //     avg_purchase_amount_30_day : {record.avg_purchase_amount_30_day}
            //   </li>
            //   <li> ggr_7_days : {record.ggr_7_days}</li>
            // </ul>
          ),
          // rowExpandable: (record) => record.name !== 'Not Expandable',
        }}
        loading={data.length === 0}
        columns={columns}
        dataSource={data}
        onChange={onChange}
        scroll={{ y: "70vh" }}
        rowKey="user_id"
        bordered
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
          playersApi.addComment({ ...editingPlayer });
          resetEditing();
        }}
      >
        <Input
          value={editingPlayer?.comment}
          onChange={(e) => {
            // console.log(editingPlayer)
            setEditingPlayer((prev) => ({
              ...prev,
              comment: e.target.value,
            }));
          }}
        />
      </Modal>
    </>
  );
};

export default React.memo(HostedPlayers);
