import React, { useContext, useEffect, useRef } from "react";



interface MessagePropsType {
  message: any,
  messenger: string,
}


const Message: React.FC<MessagePropsType> = ({ message, messenger }) => {

  const ref = useRef<null | HTMLDivElement>(null);

  const date = new Date(message.time)

  useEffect(() => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  }, [message]);

  return (
    <div
      ref={ref}
      className={`message ${message.user === "agent" && "owner"} ${message.key === "database" && "event"}`}
    >
      <div className="messageInfo">
        {/* <img
          src={
            message.senderId === currentUser.uid
              ? currentUser.photoURL
              : data.user.photoURL
          }
          alt=""
        /> */}
        {message.user === "agent"? "Me": message.user}
      </div>
      <div className="messageContent">
        <p>{message.message}</p>
        <span>{date.toLocaleString()}</span>
      </div>
      <div className="messengerName">{messenger}</div>
    </div>
  );
};

export default Message;
