/* eslint-disable jsx-a11y/click-events-have-key-events */
import React, { useEffect } from "react";
import "./MessageSender.scss";
import { Button, Input, Radio } from "antd";
import { useLocation, useParams } from "react-router-dom";
import type { RadioChangeEvent } from 'antd';
import uuid from "react-uuid";
import { SendOutlined } from "@ant-design/icons";
import mailChimpLogo from "../../assets/icons/mailchimp.svg";
import jivosieLogo from "../../assets/icons/jivosite.png";
import telegramLogo from "../../assets/icons/telegram.png";
import { playersApi } from "../../api";

const { TextArea } = Input;

const MessageSender: React.FC = () => {
  const params = useParams();
  const location = useLocation();

  console.log(params, location.state);

  const [value, setValue] = React.useState("mailchimp");
  const [userHistory, setUserHistory] = React.useState([]);

  const onChatChange = (e: RadioChangeEvent) => {
    console.log('radio checked', e.target.value);
    setValue(e.target.value);
  };

  useEffect(() => {
    if(params) {
      playersApi.getHistory(params.id)
      .then(data=> {
        console.log('userHistory',data)
        setUserHistory(data.data)
      })
    }

  }, [])

  return (
    <>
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
        {userHistory.length>0? (
          userHistory.map((item:any) => <div key={item.time}><span>{item.message} <i>{item.time}</i> </span><span style={{color: "tomato" }}>{item.user}</span> </div>)
        ): <h2>message history is not available for this user</h2>}
      </div>

        <div>

      <Radio.Group onChange={onChatChange} value={value} className="sender-messengers">
      <Radio value="mailchimp"><div className="sender-logo"> <img src={mailChimpLogo} alt="mailChimpLogo" /> </div></Radio>
      <Radio value="jivosite"><div className="sender-logo"> <img src={jivosieLogo} alt="jivosite" /> </div></Radio>
      <Radio value="telegram"><div className="sender-logo"> <img src={telegramLogo} alt="telegram" /> </div></Radio>
    </Radio.Group>
      
    
    
      </div>
      <TextArea rows={8} placeholder="Hello" />
      <div>
        <Button icon={<SendOutlined />}>Send</Button>
      </div>
    </>
  );
};

export default MessageSender;
