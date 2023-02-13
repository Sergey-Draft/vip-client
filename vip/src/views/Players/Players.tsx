/* eslint-disable consistent-return */
import React from "react";
import "./Players.scss";
import { AutoComplete, Button, InputNumber, Select, Space, Spin, Table, Tag } from "antd";
import type { ColumnsType, TableProps, ColumnType } from "antd/es/table";
import type { InputRef } from "antd";
import Input from "antd/es/input/Input";
import { EditOutlined, SearchOutlined, SendOutlined, UndoOutlined } from "@ant-design/icons";
import Modal from "antd/es/modal/Modal";
import type { FilterConfirmProps } from "antd/es/table/interface";
import Highlighter from "react-highlight-words";
import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { AnyAction } from "redux";
import { ThunkDispatch } from "redux-thunk";
import { fetchPlayers } from "../../redux/action-creators/players";
import { AppStateType } from "../../redux/store";
import { useTypedSelector } from "../../hooks/useTypedSelector";
import { playersApi } from "../../api";
import { fetchEntities } from "../../redux/action-creators/entities";
import useDebounce from "../../helpers/debounce";

const Players: React.FC = () => {
  const { managers: users } = useTypedSelector((state) => state.unique);

  interface DataType {
    manager: string;
    user_id: React.Key;
    last_30_days_deposits: number;
    last_30_days_withdraw: number;
    last_purchase_date: string;
    avg_bets_7_days: number;
    ggr_7_days: number;
    total_deposits: number;
  }

  type DataIndex = keyof DataType;

  // console.log("users", users);


  // -------------------------------------------------- filter ------------------------

  const [searchText, setSearchText] = React.useState("");
  const [searchedColumn, setSearchedColumn] = React.useState("");
  const searchInput = React.useRef<InputRef>(null);

  const handleSearch = (
    selectedKeys: string[],
    confirm: (param?: FilterConfirmProps) => void,
    dataIndex: DataIndex
  ) => {
    confirm();
    setSearchText(selectedKeys[0]);
    setSearchedColumn(dataIndex);
  };

  const handleReset = (clearFilters: () => void) => {
    clearFilters();
    setSearchText("");
  };

  const getColumnSearchProps = (
    dataIndex: DataIndex
  ): ColumnType<DataType> => ({
    // eslint-disable-next-line react/no-unstable-nested-components
    filterDropdown: ({
      setSelectedKeys,
      selectedKeys,
      confirm,
      clearFilters,
      close,
    }) => (
      // eslint-disable-next-line jsx-a11y/no-static-element-interactions
      <div style={{ padding: 8 }} onKeyDown={(e) => e.stopPropagation()}>
        <Input
          ref={searchInput}
          placeholder={`Search ${dataIndex}`}
          value={selectedKeys[0]}
          onChange={(e) =>
            setSelectedKeys(e.target.value ? [e.target.value] : [])
          }
          onPressEnter={() =>
            handleSearch(selectedKeys as string[], confirm, dataIndex)
          }
          style={{ marginBottom: 8, display: "block" }}
        />
        <Space>
          <Button
            type="primary"
            onClick={() =>
              handleSearch(selectedKeys as string[], confirm, dataIndex)
            }
            icon={<SearchOutlined />}
            size="small"
            style={{ width: 90 }}
          >
            Search
          </Button>
          <Button
            onClick={() => clearFilters && handleReset(clearFilters)}
            size="small"
            style={{ width: 90 }}
          >
            Reset
          </Button>
          <Button
            type="link"
            size="small"
            onClick={() => {
              confirm({ closeDropdown: false });
              setSearchText((selectedKeys as string[])[0]);
              setSearchedColumn(dataIndex);
            }}
          >
            Filter
          </Button>
          <Button
            type="link"
            size="small"
            onClick={() => {
              close();
            }}
          >
            close
          </Button>
        </Space>
      </div>
    ),
    // eslint-disable-next-line react/no-unstable-nested-components
    filterIcon: (filtered: boolean) => (
      <SearchOutlined style={{ color: filtered ? "#1890ff" : undefined }} />
    ),
    onFilter: (value, record) =>
      record[dataIndex]
        ?.toString()
        ?.toLowerCase()
        ?.includes((value as string).toLowerCase()),
    onFilterDropdownOpenChange: (visible) => {
      if (visible) {
        setTimeout(() => searchInput.current?.select(), 100);
      }
    },
    render: (text) =>
      searchedColumn === dataIndex ? (
        <Highlighter
          highlightStyle={{ backgroundColor: "#ffc069", padding: 0 }}
          searchWords={[searchText]}
          autoEscape
          textToHighlight={text ? text.toString() : ""}
        />
      ) : (
        text
      ),
  });

  // -------------------------------------------- filter END -----------------------

  const dispatch: ThunkDispatch<AppStateType, never, AnyAction> = useDispatch();

  const [managerName, setManager] = React.useState("");
  const [editingPlayer, setEdititngPlayer] = React.useState<DataType>(
    {} as DataType
  );

  const { players, loading, error } = useTypedSelector(
    (state) => state.players
  );

  React.useEffect(() => {
    dispatch(fetchEntities());
  }, []);
  React.useEffect(() => {
    if (players.length === 0) {
      dispatch(fetchPlayers());
    }
    // console.log(players)
  }, []);

  const handleChange = (value: string) => {
    console.log(`selected ${value}`);
    setManager(value);
  };

  const [tableData, setTableData] = React.useState<DataType[]>([]);
  // console.log('tableData', tableData)
  const [isEditing, setIsEditing] = React.useState<boolean>(false);

  const [rowKeys, setRowKeys] = React.useState([]);
  const [rows, setSelectedRows] = React.useState([]);

  const [searchField, setSearchField] = React.useState("");
  const [isSearching, setIsSearching] = React.useState(false);



  function searchCharacters(search: unknown) {
    setIsSearching(true)
    return playersApi.searchID(search)
      .then(r => {
        const searchResult = r.data
        setTableData([...searchResult]);
        setIsSearching(false); 
      } );
  }

  const onEditManager = (record: DataType) => {
    console.log("EditManager:", record);
    setIsEditing(true);
    setEdititngPlayer(record);
  };

  const FilterByNameInput = (
    <Input
      placeholder="search by ID"
      value={searchField}
      style={{ display: "flex", width: "25%" }}
      onChange={(e:React.ChangeEvent<HTMLInputElement>) => {
        const currentValue = e.target.value;
        // if(!Number(currentValue)) {
        //   return
        // }
        console.log(e.target.value);
        setSearchField(currentValue);
      }}
    />
  );

  React.useEffect(() => {
    setTableData(players);
  }, [loading]);

  const columns: ColumnsType<DataType> = [
    {
      title: (
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            flexWrap: "wrap",
            padding: "0 5px 0 5px"
          }}
        >
          {FilterByNameInput}
          <div           style={{
            display: "flex",
            flexDirection: "row",
            gap: "1rem",
          }} >
                      <Button
            icon={<SearchOutlined />}
            type="primary"
            onClick={() => {
              if(!searchField) {
                return
              }
              searchCharacters(searchField)
            }}
          >
            Search by ID (includes)
          </Button>
          <Button
            icon={<UndoOutlined />}
            className="reset-btn"
            type="primary"
            onClick={() => {
              setTableData(players)
              setSearchField("");
            }}
          >
            Reset
          </Button>
          </div>


        </div>
      ),
      width: "30%",
      children: [
        {
          title: "ID",
          dataIndex: "user_id",
          sorter: (a: any, b: any) => a.user_id - b.user_id,
          defaultSortOrder: "descend",
          render: (record) => (
            <NavLink to={`/app/dashboard/${record}`}>{record}</NavLink>
          ),
          // ...getColumnSearchProps("user_id"),
        },
        {
          title: "last 30 days deposits",
          width: "fit-content",
          dataIndex: "last_30_days_deposits",
          sorter: (a, b) => a.last_30_days_deposits - b.last_30_days_deposits,
          defaultSortOrder: "descend",
          ...getColumnSearchProps("last_30_days_deposits"),
        },
        {
          title: "last 30 days withdraw",
          width: "fit-content",
          dataIndex: "last_30_days_withdraw",
          sorter: (a, b) => a.last_30_days_withdraw - b.last_30_days_withdraw,
          defaultSortOrder: "descend",
          ...getColumnSearchProps("last_30_days_withdraw"),
        },
        {
          title: "avg bets 7 days",
          width: "fit-content",
          dataIndex: "avg_bets_7_days",
          sorter: (a, b) => a.avg_bets_7_days - b.avg_bets_7_days,
          defaultSortOrder: "descend",
          ...getColumnSearchProps("avg_bets_7_days"),
        },
        {
          title: "last purchase date",
          dataIndex: "last_purchase_date",
          sorter: (a, b) => a.total_deposits - b.total_deposits,
          defaultSortOrder: "descend",
          ...getColumnSearchProps("total_deposits"),
        },
        {
          title: "last purchase date",
          dataIndex: "last_purchase_date",
          sorter: (a, b) => a.total_deposits - b.total_deposits,
          defaultSortOrder: "descend",
          ...getColumnSearchProps("total_deposits"),
        },
        {
          title: "ggr 7 days",
          dataIndex: "ggr_7_days",
          sorter: (a: any, b: any) =>
            new Date(a.ggr_7_days).getTime() -
            new Date(b.last_purchase_date).getTime(),
          defaultSortOrder: "descend",
          // render: (record) =>
          //   moment(record.slice(0, 19)).fromNow(),
        },
        {
          title: "Manager",
          sorter: (a: any, b: any) => a!.manager - b!.manager,
          defaultSortOrder: "descend",
          ...getColumnSearchProps("manager"),
          render: (record) => {
            if (record.manager) {
              const managerLabel = users.map(
                // eslint-disable-next-line array-callback-return
                (item: { value: string; label: string }) => {
                  if (item.value === record.manager) {
                    return item.label;
                  }
                }
              );
              return <div className="manager_assigned">{managerLabel}</div>;
            }
            return (
              <div className="manager_not_assigned" color="#f50">
                none
              </div>
            );
          },
        },
        {
          title: "Actions",
          className: "table-actions",
          render: (record) => (
            <EditOutlined
              onClick={() => {
                onEditManager(record);
              }}
            />
          ),
        },
      ],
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

  // rowSelection object indicates the need for row selection
  const rowSelection = {
    onChange: (selectedRowKeys: React.Key[], selectedRows: DataType[]) => {
      console.log(
        `selectedRowKeys: ${selectedRowKeys}`,
        "selectedRows: ",
        selectedRows
      );
      setRowKeys(selectedRowKeys as any);
      setSelectedRows(selectedRows as any);
      console.log(rowKeys);
    },
    // getCheckboxProps: (record: DataType) => ({
    //   disabled: record.course === "Disabled User",
    //   name: record.course,
    // }),
  };

  const handleSendHost = (data: any) => {
    if (rows.length > 0) {
      const send: { player_id: any; manager_id: any }[] = [];
      rows.map((item: any) =>
        send.push({
          player_id: item.user_id,
          manager_id: data.manager,
        })
      );
      playersApi.setManagers({
        assignment: [...send],
      });
    } else {
      playersApi.setManagers({
        assignment: [{ player_id: data.user_id, manager_id: data.manager }],
      });
    }
  };



  if (loading) {
    return (
      <div
        style={{
          height: "100vh",
          width: "100vw",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Spin size="large" />
      </div>
    );
  }
  // if(error) {
  //   return <h1>{error} <Button onClick={() => navigate("/app")  } >Main</Button>  </h1>
  // }

  return (
    <div className="table-wrapper">
        <div className="table-name">Players</div>
        <div className="table-container">
          <Table
            rowSelection={{
              type: "checkbox",
              ...rowSelection,
            }}
            columns={columns}
            dataSource={tableData}
            // expandable={{
            //   expandedRowRender: (record) => record.company.name,
            //   // rowExpandable: (record) => record.name !== 'Not Expandable',
            // }}
            loading={loading || isSearching}
            onChange={onChange}
            // scroll={{ y: "60vh" }}
            rowKey="user_id"
            // pagination={false}
            bordered
            size="middle"
          />
          <Modal
            title="Select Player Manager"
            open={isEditing}
            okText="Save"
            onCancel={() => {
              setIsEditing(false);
            }}
            onOk={() => {
              setTableData((pre: any) =>
                pre.map((player: DataType) => {
                  if (player.user_id === editingPlayer.user_id) {
                    console.log(editingPlayer);
                    // eslint-disable-next-line no-param-reassign
                    player.manager = managerName;
                    console.log(player);
                    handleSendHost(editingPlayer);
                  }
                  return player;
                })
              );
              if (rowKeys.length > 0) {
                rowKeys.map((key) =>
                  // eslint-disable-next-line array-callback-return
                  tableData.map((row) => {
                    if (key === row.user_id) {
                      // eslint-disable-next-line no-param-reassign
                      row.manager = managerName;
                    }
                  })
                );
              }
              console.log("SELECTED: ", editingPlayer);
              setIsEditing(false);
              setManager("");
            }}
          >
            <Select
              placeholder="select Manager"
              allowClear
              style={{ width: "300px" }}
              value={managerName}
              onChange={handleChange}
              options={users}
            />
          </Modal>
        </div>
      </div>
  );
};

export default Players;
