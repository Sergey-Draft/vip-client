/* eslint-disable react-hooks/rules-of-hooks */
import React from "react";
import "./OutliersTable.scss";
import { Divider, Table, Typography } from "antd";
import { ColumnsType, TableProps } from "antd/es/table";
import { ThunkDispatch } from "redux-thunk";
import { useDispatch } from "react-redux";
import { AnyAction } from "redux";
import { useTypedSelector } from "../../hooks/useTypedSelector";
import { AppStateType } from "../../redux/store";
import { outliersApi } from "../../api";

const OutliersTable: React.FC = () => {
  interface DataType {
    id: React.Key;
    user_id: number;
    event_name: string;
    event_ts: string;
    event_value: number;
    reason: string;
  }

  // const initialDataType = {
  //   id:null as unknown as number,
  //   user_id: null as unknown as number,
  //   event_name: "",
  //   event_ts: "",
  //   event_value: null as unknown as number,
  //   reason: "",
  // };

  // const { hosted, error, loading } = useTypedSelector(
  //   (state) => state.hostedPlayers
  // );

  const [tableData, setTData] = React.useState<any>(null);
  const [loading, setLoading] = React.useState<any>(null);

  React.useEffect(() => {
    setLoading(true);
    outliersApi.getOutliers().then((outliers) => {
      console.log(outliers);
      setTData(outliers.data);
      setLoading(false);
    });
  }, []);

  // const navigate = useNavigate();

  const dispatch: ThunkDispatch<AppStateType, never, AnyAction> = useDispatch();

  const [rowData, setRowData] = React.useState({});

  // if (loading) {
  //   return <Spinner />;
  // }

  // if (error) {
  //   return <div>{error}</div>;
  // }

  // const handleChange = (value: string) => {
  //   console.log(`selected ${value}`);
  // };

  // const onDeletePlayer = (record: { user_id: number }) => {
  //   setData((prev) =>
  //     prev.filter((players) => players.user_id !== record.user_id)
  //   );
  // };

  // const onEditPlayer = (record: any) => {
  //   setIsEditing(true);
  //   setEditingPlayer({ ...record });
  // };

  const columns: ColumnsType<DataType> = [
    {
      title: "ID",
      dataIndex: "user_id",
      sorter: (a: any, b: any) => a.user_id - b.user_id,
      defaultSortOrder: "descend",
    },
    {
      title: "Event",
      dataIndex: "event_name",
      width: "fit-content",
      sorter: (a: any, b: any) => a.event_name - b.event_name,
      defaultSortOrder: "descend",
    },

    {
      title: "Date",
      width: "fit-content",
      dataIndex: "event_ts",
      sorter: (a: any, b: any) => a.event_ts - b.event_ts,
      defaultSortOrder: "descend",
    },
    {
      title: "Event value",
      width: "fit-content",
      dataIndex: "event_value",
      sorter: (a: any, b: any) => a.event_value - b.event_value,
      defaultSortOrder: "descend",
    },
    {
      title: "Reason",
      width: "fit-content",
      dataIndex: "reason",
      sorter: (a: any, b: any) => a.reason - b.reason,
      defaultSortOrder: "descend",
    },
  ];

  const onChange: TableProps<DataType>["onChange"] = (
    pagination,
    filters,
    sorter,
    extra
  ) => {
    console.log("params", pagination, filters, sorter, extra);
  };

  return (
    <div className="table-wrapper">
      <div className="table-name">Outliers</div>
      <div className="table-container">
        <Table
          onRow={(record, rowIndex) => ({
            onClick: (event) => {
              console.log(record, event);
              setRowData(record);
            },
          })}
          loading={loading}
          columns={columns}
          dataSource={tableData}
          onChange={onChange}
          scroll={{ y: "70vh" }}
          rowKey="key"
          bordered
          size="small"
        />
      </div>
    </div>
  );
};

export default React.memo(OutliersTable);
