/* eslint-disable jsx-a11y/click-events-have-key-events */
import React, { useContext, useEffect } from "react";
import "./UserStories.scss";
import { Button, Checkbox, Spin, Tabs, TabsProps } from "antd";
import { useLocation, useParams } from "react-router-dom";
import uuid from "react-uuid";
import TextArea from "antd/es/input/TextArea";
import { SendOutlined } from "@ant-design/icons";
import { CheckboxValueType } from "antd/es/checkbox/Group";
import { ThunkDispatch } from "redux-thunk";
import { AnyAction } from "redux";
import { useDispatch } from "react-redux";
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

const UserStories: React.FC = () => {
  const params = useParams();
  const location = useLocation();
  const { setContext } = useContext(Context);
  const { context } = React.useContext(Context);

  console.log('loaction.state', location.state)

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

  const initialActiveChats = [
    "mailchimp",
    "jivosite",
    "database",
    "intercom",
    "telegram",
  ];

  interface initialInputsStateType {
    mailchimp: string;
    jivosite: string;
    clickhouse: string;
    telegram: string;
    intercom: string;
    [tabKey: string]: string
}

  // change chats status
  const [activeChats, setIsActiveChats] =React.useState<CheckboxValueType[]>(initialActiveChats);
  const [userHistory, setUserHistory] = React.useState<unknown[]>([]);
  const [tabKey, setTabKey] = React.useState<string>("mailchimp");
  const [titleTabKey, setTitleTabKey] = React.useState<string>("1");
  const [inputsState, setInputsState] = React.useState<initialInputsStateType>(initialInputsState);

  const inputsHandler = (event:  { target: HTMLTextAreaElement }) => {
    // console.log(event.target);
    setInputsState({
      ...inputsState,
      [event.target.name]: event.target.value,
    });
  };

  const sendMessage = () => {
    if(inputsState[tabKey].trim() === "") {
      return
    }
    const sendData = {
      user_id: [params.id],
      message: inputsState[tabKey],
    };
    dispatch(sendMsg(tabKey, sendData));
    setInputsState(initialInputsState);
  }

  const handleEnterPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.keyCode === 13) {
      sendMessage();
    }
  };

  const emojiHandler = (e: React.BaseSyntheticEvent) => {
    setInputsState({
      ...inputsState,
      [tabKey]: (inputsState[tabKey] += e.target.outerText),
    });
  };



  // eslint-disable-next-line consistent-return
  const onPickedChatShown = (checkedValues: CheckboxValueType[]) => {
    if (checkedValues) {
      const filteredHistory: any[] = [];
      checkedValues.forEach((value) =>
        history.forEach((item: { key: string | number | boolean }) => {
          if (item.key === value) filteredHistory.push(item);
        })
      );
      console.log(filteredHistory)
      setUserHistory(
        filteredHistory.sort((a, b) => (a.time > b.time ? 1 : -1))
      );
    }
    setIsActiveChats([...checkedValues]);
    // console.log("checked = ", checkedValues);
    // console.log("activeChats = ", activeChats);
  };

  useEffect(() => {
    if (Object.keys(params).length !== 0) {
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
    // console.log(key);
    setTabKey(key);
  };

  const onChangeTitleTabs = (key: string) => {
    // console.log(key);
    setTitleTabKey(key);
  };


  const items: TabsProps["items"] = [
    {
      key: "mailchimp",
      label: `Mailchimp`,
      children: [
        <TextArea
        key="mailchimp"
          placeholder="Enter your message mailchimp"
          name="mailchimp"
          value={inputsState.mailchimp}
          onChange={inputsHandler}
          bordered={false}
          autoSize={{ minRows: 3, maxRows: 5 }}
          maxLength={1000}
          onKeyDown={(e) => handleEnterPress(e)}
        />,
      ],
    },
    {
      key: "jivosite",
      label: `Jivosite`,
      children: [
        <TextArea
        key="jivosite"
          placeholder="Enter your message jivosite"
          name="jivosite"
          value={inputsState.jivosite}
          onChange={inputsHandler}
          bordered={false}
          autoSize={{ minRows: 3, maxRows: 5 }}
          maxLength={1000}
          onKeyDown={(e) => handleEnterPress(e)}
        />,
      ],
    },
    {
      key: "intercom",
      label: `Intercom`,
      children: [
        <TextArea
        key="intercom"
          placeholder="Enter your message intercom"
          name="intercom"
          value={inputsState.intercom}
          onChange={inputsHandler}
          bordered={false}
          autoSize={{ minRows: 3, maxRows: 5 }}
          maxLength={1000}
          onKeyDown={(e) => handleEnterPress(e)}
        />,
      ],
    },
    {
      key: "telegram",
      label: `Telegram`,
      children: [
        <TextArea
        key="telegram"
          placeholder="Enter your telegram"
          name="telegram"
          value={inputsState.telegram}
          onChange={inputsHandler}
          bordered={false}
          autoSize={{ minRows: 3, maxRows: 5 }}
          maxLength={1000}
          onKeyDown={(e) => handleEnterPress(e)}
        />,
      ],
    },
  ];

  const titleTabs: TabsProps["items"] = [
    {
      key: "1",
      label: `Last messages`,
      children: [
        <div className="list-item-user__container" key="user__container">
          {listOfUsers.map((item) => (
            <ListItemUser
              id={item.id}
              name_user={item.name_user}
              message={item.message}
              date={item.date}
              key={uuid()}
            />
          ))}
        </div>,
      ],
    },
    {
      key: "2",
      label: `Player's information`,
      children: [
        <div className="card-message-page-wrapper" key="message-page-wrapper">
          {location.state ? (
            Object.keys(location.state).map((keyItem) => (
              <CardMessagePage keyItem={keyItem} items={location.state} key={uuid()} />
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


  return (
    <>
      {/* <div className="chat-page-header">Chat</div> */}
      <div className="chat-messengers">
        <Checkbox.Group
          defaultValue={initialActiveChats}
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
                className={`${
                  activeChats.includes("mailchimp") ? "checked" : ""
                }`}
                alt="mailChimpLogo"
              />{" "}
            </div>
          </Checkbox>
          <Checkbox value="jivosite" key="jivosite">
            <div className="sender-logo">
              {" "}
              <img
                src={jivochatLogo}
                className={`${
                  activeChats.includes("jivosite") ? "checked" : ""
                }`}
                alt="jivosite"
              />{" "}
            </div>
          </Checkbox>
          <Checkbox value="database" key="clickhouse">
            <div className="sender-logo">
              <img
                src={clickhouseLogo}
                className={`${
                  activeChats.includes("database") ? "checked" : ""
                }`}
                alt="clickhouse"
              />{" "}
            </div>
          </Checkbox>
          <Checkbox value="intercom" key="intercom">
            <div className="sender-logo">
              <img
                src={intercomLogo}
                className={`${
                  activeChats.includes("intercom") ? "checked" : ""
                }`}
                alt="intercom"
              />{" "}
            </div>
          </Checkbox>
          <Checkbox value="telegram" key="telegram">
            <div className="sender-logo">
              <img
                src={telegramLogo}
                className={`${
                  activeChats.includes("telegram") ? "checked" : ""
                }`}
                alt="telegram"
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
            <div className="controls-panel">
              <div
                className="emoji-container"
                role="presentation"
                onClick={(e) => {
                  emojiHandler(e);
                }}
              >
                <span className="grinning-face" role="presentation">
                  {" "}
                  &#128512;
                </span>
                <span className="dog-face" role="presentation">
                  &#128054;
                </span>
                <span className="tears-joy" role="presentation">
                &#128514;
                </span>
                <span className="sunglasses-face" role="presentation">
                &#128526;
                </span>
                <span className="devil-face" role="presentation">
                &#128520;
                </span>	
                <span className="screaming-face" role="presentation">
                &#128561;
                </span>
                <span className="clown-face" role="presentation">
                &#129313;
                </span>
                <span className="money-bag" role="presentation">
                &#128176;
                </span>
                <span className="gift-box" role="presentation">
                &#127880;
                </span>
              </div>

              <Button
                shape="circle"
                type="text"
                style={{ color: "gray" }}
                icon={<SendOutlined />}
                onClick={sendMessage}
              />
            </div>
          </div>
        </div>

        {/* Client part */}
        <div className="client-area-wrapper">
          <Tabs
            defaultActiveKey="1"
            items={titleTabs}
            onChange={onChangeTitleTabs}
            size="small"
            type="card"
          />
        </div>
      </div>
    </>
  );
};

export default UserStories;
