/* eslint-disable jsx-a11y/click-events-have-key-events */
import React, { useContext, useEffect } from "react";
import "./MessageSender.scss";
import { Button, Radio, Tabs, TabsProps } from "antd";
import { useLocation, useParams } from "react-router-dom";
import type { RadioChangeEvent } from "antd";
import uuid from "react-uuid";
import TextArea from "antd/es/input/TextArea";
import { SendOutlined } from "@ant-design/icons";
import mailChimpLogo from "../../assets/icons/mailchimp.svg";
import jivosieLogo from "../../assets/icons/jivosite.png";
import telegramLogo from "../../assets/icons/telegram.png";
import { playersApi } from "../../api";
import EmailSenderJS from "../../components/EmailJS/EmailSenderJS";
import { Context } from "../../helpers/Context";

const MessageSender: React.FC = () => {
  const params = useParams();
  const location = useLocation();
  const { setContext } = useContext(Context);

  // console.log(params, location.state);

  const [value, setValue] = React.useState("mailchimp");
  const [userHistory, setUserHistory] = React.useState([]);

  const onChatChange = (e: RadioChangeEvent) => {
    // console.log('radio checked', e.target.value);
    setValue(e.target.value);
  };

  useEffect(() => {
    if (Object.keys(params).length !== 0) {
      console.log("params", params);
      setContext({ userID: params.id });
      playersApi.getHistory(params.id).then((data) => {
        console.log("userHistory", data);
        setUserHistory(data.data.database);
      });
    }
    return () => {
      setContext({ userID: null });
    };
  }, []);

  const onChangeTabs = (key: string) => {
    console.log(key);
  };

  const items: TabsProps["items"] = [
    {
      key: "1",
      label: `Mailchimp`,
      children: [
        <TextArea
          placeholder="Enter your message mailchimp"
          bordered={false}
          autoSize={{ minRows: 3, maxRows: 5 }}
          maxLength={1000}
        />,
      ],
    },
    {
      key: "2",
      label: `Jivosite`,
      children: [
        <TextArea
          placeholder="Enter your message jivosite"
          bordered={false}
          autoSize={{ minRows: 3, maxRows: 5 }}
          maxLength={1000}
        />,
      ],
    },
    {
      key: "3",
      label: `Intercom`,
      // children: `Intercom`,
      disabled: true,
    },
    {
      key: "4",
      label: `Telegram`,
      children: [
        <TextArea
          placeholder="Enter your telegram"
          bordered={false}
          autoSize={{ minRows: 3, maxRows: 5 }}
          maxLength={1000}
        />,
      ],
    },
  ];

  return (
    <>
      <div className="chat-page-header">
          Chat
      </div>

      <div className="chat-page">
        <div className="chat-area-wrapper">
          <div className="chat-footer">
            <div className="messengers-panel">
              <Tabs
                defaultActiveKey="1"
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
              />
            </div>
          </div>
        </div>


{/* Client part */}
        <div className="client-area-wrapper">


        <div>
          {location.state
            ? Object.keys(location.state).map((key) => (
                 <ul key={uuid()}>
                  <li key={uuid()}>
                    {key} : {location.state[key]}
                  </li>
                </ul> 
              ))
            : "player not selected"}
          <br />

          <div className="user-history">
            {userHistory.length > 0 ? (
              userHistory.map((item: any) => (
                <div key={item.time}>
                  <span>
                    {item.message} <i>{item.time}</i>{" "}
                  </span>
                  <span style={{ color: "tomato" }}>{item.user}</span>{" "}
                </div>
              ))
            ) : (
              <h2>message history is not available for this user</h2>
            )}
          </div>
        </div>

        </div>
      </div>

      {/* <div>
        <Radio.Group
          onChange={onChatChange}
          value={value}
          className="sender-messengers"
        >
          <Radio value="mailchimp">
            <div className="sender-logo">
              {" "}
              <img src={mailChimpLogo} alt="mailChimpLogo" />{" "}
            </div>
          </Radio>
          <Radio value="jivosite">
            <div className="sender-logo">
              {" "}
              <img src={jivosieLogo} alt="jivosite" />{" "}
            </div>
          </Radio>
          <Radio value="telegram">
            <div className="sender-logo">
              {" "}
              <img src={telegramLogo} alt="telegram" />{" "}
            </div>
          </Radio>
        </Radio.Group>
      </div>
      <EmailSenderJS /> */}
    </>
  );
};

export default MessageSender;
