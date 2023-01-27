import React from "react";
import { UserOutlined } from "@ant-design/icons";
import { Avatar } from "antd";
import "./ListItemUser.scss";

type ListItemUserType = {
  id: string;
  name_user: string;
  message: string;
  date: string;
};
const ListItemUser: React.FC<ListItemUserType> = ({
  id,
  name_user,
  message,
  date,
}) => {
  console.log();
  return (
    <div className="list-item-user__wrapper">
      <div className="list-item-user__about-user">
        <div className="list-item-user__img">
          <Avatar size="large" icon={<UserOutlined />} />
        </div>
        <div className="list-item-user__content">
          <div className="list-item-user__name">{name_user}</div>
          <div className="list-item-user__message">{message}</div>
        </div>
      </div>

      <div className="list-item-user__date">{date}</div>
    </div>
  );
};

export default ListItemUser;
