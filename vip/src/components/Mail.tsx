import React from "react";
import { Input } from "antd";
import UserList from "./UserList/UserList";

const { TextArea } = Input;

const Massmail: React.FC = () => (
  <>
    <TextArea rows={4} />
    <br />
    <br />
    <TextArea rows={4} placeholder="maxLength is 6" maxLength={6} />
    <UserList />
  </>
);

export default Massmail;
