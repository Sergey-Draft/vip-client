/* eslint-disable jsx-a11y/click-events-have-key-events */
import React, { useContext, useEffect } from "react";
import "./MessageSender.scss";
import { Button, Checkbox, Spin, Tabs, TabsProps } from "antd";
import { useLocation, useParams } from "react-router-dom";
import uuid from "react-uuid";
import TextArea from "antd/es/input/TextArea";
import {
  AlertOutlined,
  BankOutlined,
  CalendarOutlined,
  CoffeeOutlined,
  CrownOutlined,
  DeploymentUnitOutlined,
  DollarCircleOutlined,
  DollarOutlined,
  EuroOutlined,
  ExperimentOutlined,
  ScheduleOutlined,
  SendOutlined,
  TeamOutlined,
} from "@ant-design/icons";
import { CheckboxValueType } from "antd/es/checkbox/Group";
import { ThunkDispatch } from "redux-thunk";
import { AnyAction } from "redux";
import { useDispatch } from "react-redux";
import Icon from "@ant-design/icons/lib/components/Icon";
import mailChimpLogo from "../../assets/icons/mailchimp.svg";
import jivochatLogo from "../../assets/icons/jivochat.png";
import telegramLogo from "../../assets/icons/telegram.svg";
import clickhouseLogo from "../../assets/icons/clickhouse.svg";
import intercomLogo from "../../assets/icons/intercom.svg";
import { Context } from "../../helpers/Context";
import Message from "./Message";
import { useTypedSelector } from "../../hooks/useTypedSelector";
import { AppStateType } from "../../redux/store";
import { fetchHistory, sendMsg } from "../../redux/action-creators/messages";
import CardMessagePage from "../../components/CardMessagePage/CardMessagePage";
import ListItemUser from "../../components/ListItemUser/ListItemUser";

const listOfUsers = [
  {
    id: "1234",
    name_user: "John",
    message: "Lorem ipsum dolor sit amet",
    date: "Wensday",
  },
  {
    id: "12435",
    name_user: "Vikki",
    message: "Lorem ipsum dolor sit amet",
    date: "Sunday",
  },
  {
    id: "2589",
    name_user: "Alex",
    message: "Lorem ipsum dolor sit amet",
    date: "Today",
  },
];

const iconsForCard = [
  TeamOutlined,
  CalendarOutlined,
  ScheduleOutlined,
  DollarOutlined,
  AlertOutlined,
  DollarCircleOutlined,
  EuroOutlined,
  ExperimentOutlined,
  CrownOutlined,
  CoffeeOutlined,
  BankOutlined,
  DeploymentUnitOutlined,
];

const MessageSender: React.FC = () => {
  const params = useParams();
  const location = useLocation();
  const { setContext } = useContext(Context);
  const { context } = React.useContext(Context);

  const dispatch: ThunkDispatch<AppStateType, never, AnyAction> = useDispatch();

  const { history, loading, error } = useTypedSelector(
    (state) => state.messages
  );

  const initialInputsState = {
    mailchimp: "",
    jivosite: "",
    clickhouse: "",
    telegram: "",
    intercom: "",
  };

  const [userHistory, setUserHistory] = React.useState<any[]>([]);
  const [tabKey, setTabKey] = React.useState<any>("intercom");
  const [inputsState, setInputsState] = React.useState<any>(initialInputsState);

  const inputsHandler = (event: { target: any }) => {
    console.log(event.target.name);
    setInputsState({
      ...inputsState,
      [event.target.name]: event.target.value,
    });
    console.log(inputsState);
  };

  // eslint-disable-next-line consistent-return
  const onPickedChatShown = (checkedValues: CheckboxValueType[]) => {
    if (checkedValues) {
      const filteredHistory: any[] = [];
      checkedValues.forEach((value) =>
        history.forEach((item: { key: string | number | boolean }) => {
          console.log(item);
          if (item.key === value) filteredHistory.push(item);
        })
      );
      setUserHistory(
        filteredHistory.sort((a, b) => (a.time > b.time ? 1 : -1))
      );
    }

    // console.log("checked = ", checkedValues);
  };

  useEffect(() => {
    if (Object.keys(params).length !== 0) {
      // console.log("params", params);
      setContext({ ...context, userID: params.id });
      dispatch(fetchHistory(params.id as string));
    }
    return () => {
      setContext({ ...context, userID: null });
    };
  }, []);

  useEffect(() => {
    setUserHistory(history);
  }, [history]);

  const onChangeTabs = (key: string) => {
    console.log(key);
    setTabKey(key);
  };

  const items: TabsProps["items"] = [
    {
      key: "mailchimp",
      label: `Mailchimp`,
      children: [
        <TextArea
          placeholder="Enter your message mailchimp"
          name="mailchimp"
          value={inputsState.mailchimp}
          onChange={inputsHandler}
          bordered={false}
          autoSize={{ minRows: 3, maxRows: 5 }}
          maxLength={1000}
        />,
      ],
    },
    {
      key: "jivosite",
      label: `Jivosite`,
      disabled: true,
      children: [
        <TextArea
          placeholder="Enter your message jivosite"
          name="jivosite"
          value={inputsState.jivosite}
          onChange={inputsHandler}
          bordered={false}
          autoSize={{ minRows: 3, maxRows: 5 }}
          maxLength={1000}
        />,
      ],
    },
    {
      key: "intercom",
      label: `Intercom`,
      children: [
        <TextArea
          placeholder="Enter your message intercom"
          name="intercom"
          value={inputsState.intercom}
          onChange={inputsHandler}
          bordered={false}
          autoSize={{ minRows: 3, maxRows: 5 }}
          maxLength={1000}
        />,
      ],
    },
    {
      key: "telegram",
      label: `Telegram`,
      children: [
        <TextArea
          placeholder="Enter your telegram"
          name="telegram"
          value={inputsState.telegram}
          onChange={inputsHandler}
          bordered={false}
          autoSize={{ minRows: 3, maxRows: 5 }}
          maxLength={1000}
        />,
      ],
    },
  ];

  const titleTabs: TabsProps["items"] = [
    {
      key: "1",
      label: `Last messages`,
      children: [
        <div className="list-item-user__container">
          {listOfUsers.map((item) => (
            <ListItemUser
              id={item.id}
              name_user={item.name_user}
              message={item.message}
              date={item.date}
            />
          ))}
        </div>,
      ],
    },
    {
      key: "2",
      label: `Player's information`,
      children: [
        <div className="card-message-page-wrapper">
          {location.state ? (
            Object.keys(location.state).map((keyItem) => (
              <CardMessagePage keyItem={keyItem} items={location.state} />
            ))
          ) : (
            <p>Player not selected</p>
          )}
        </div>,
      ],
    },
  ];

  const messages = userHistory?.map((item: any) => (
    <Message message={item} messenger={item.key || item.type} key={uuid()} />
  ));

  // const messages = userHistory.map((item) => <Message message={item} key={uuid()} /> )

  if (loading) {
    return (
      <div
        style={{
          height: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Spin size="large" />
      </div>
    );
  }

  console.log("location.state", location.state);

  return (
    <>
      <div className="chat-page-header">Chat</div>
      <div className="chat-messengers">
        <Checkbox.Group
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "row",
            flexWrap: "wrap",
            alignItems: "center",
          }}
          onChange={onPickedChatShown}
        >
          <Checkbox value="mailchimp" key="mailchimp">
            {" "}
            <div className="sender-logo">
              {" "}
              <img
                src={mailChimpLogo}
                alt="mailChimpLogo"
                style={{
                  height: "100%",
                  filter: "grayscale(1)",
                  opacity: "0.6",
                }}
              />{" "}
            </div>
          </Checkbox>
          <Checkbox value="jivosite" key="jivosite">
            <div className="sender-logo">
              {" "}
              <img
                src={jivochatLogo}
                alt="jivosite"
                style={{
                  height: "100%",
                  filter: "grayscale(1)",
                  opacity: "0.6",
                }}
              />{" "}
            </div>
          </Checkbox>
          <Checkbox value="database" key="clickhouse">
            <div className="sender-logo">
              <img
                src={clickhouseLogo}
                alt="clickhouse"
                style={{ filter: "grayscale(1)", opacity: "0.6" }}
              />{" "}
            </div>
          </Checkbox>
          <Checkbox value="intercom" key="intercom">
            <div className="sender-logo">
              <img
                src={intercomLogo}
                alt="intercom"
                style={{ filter: "grayscale(1)", opacity: "0.6" }}
              />{" "}
            </div>
          </Checkbox>
          <Checkbox value="telegram" key="telegram">
            <div className="sender-logo">
              <img
                src={telegramLogo}
                alt="telegram"
                style={{ filter: "grayscale(1)", opacity: "0.6" }}
              />{" "}
            </div>
          </Checkbox>
        </Checkbox.Group>
      </div>
      <div className="chat-page">
        <div className="chat-area-wrapper">
          <div className="chat-body">{messages}</div>

          <div className="chat-footer">
            <div className="messengers-panel">
              <Tabs
                defaultActiveKey="mailchimp"
                items={items}
                onChange={onChangeTabs}
                size="small"
              />
            </div>
            {/* <div className="main-input-area"><TextArea placeholder="Enter your message" bordered={false} autoSize={{ minRows: 3, maxRows: 5 }}  maxLength={1000} /> </div> */}
            <div className="controls-panel">
              controls
              <Button
                shape="circle"
                type="text"
                style={{ color: "gray" }}
                icon={<SendOutlined />}
                onClick={() => {
                  // setUserHistory([
                  //   ...history,
                  //   {
                  //     time: "2024-12-23T15:28:33",
                  //     message: inputsState[tabKey],
                  //     user: "agent",
                  //     key: tabKey
                  //   },
                  // ]);
                  const sendData = {
                    user_id: [params.id],
                    message: inputsState[tabKey],
                  };
                  // messagesApi.sendMsg(tabKey, sendData)
                  // .then((data:any) => console.log(data))
                  dispatch(sendMsg(tabKey, sendData));
                  setInputsState(initialInputsState);
                }}
              />
            </div>
          </div>
        </div>

        {/* Client part */}
        <div className="client-area-wrapper">
          <Tabs
            defaultActiveKey="1"
            items={titleTabs}
            onChange={onChangeTabs}
            size="small"
            type="card"
          />
          {/* <div className="client-area-name"> Player&apos;s information </div> */}
          {/* <div className="card-message-page-wrapper">
            {location.state ? (
              Object.keys(location.state).map((keyItem) => (
                <CardMessagePage keyItem={keyItem} items={location.state} />
              ))
            ) : (
              <p>Player not selected</p>
            )}
          </div> */}
        </div>
      </div>
    </>
  );
};

export default MessageSender;
