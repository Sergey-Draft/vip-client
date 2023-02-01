import React, { useState } from "react";
import { Modal, Typography } from "antd";

import "./ModalAddUser.scss";

interface ModalAddUserType {
  name: string;
  password: string | null;
  email: string;
}

const { Paragraph } = Typography;

const ModalAddUser = ({ name, password, email }: ModalAddUserType) => {
  const [isModalOpen, setIsModalOpen] = useState(true);

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  return (
    <Modal
      title="Adding user"
      open={isModalOpen}
      onOk={handleOk}
      onCancel={handleCancel}
    >
      <div style={{ fontWeight: "700", color: "#3E3F42" }}>
        You create a new user with name{" "}
        <p style={{ fontWeight: "700", color: "#2250da", display: "inline" }}>
          {name}
        </p>{" "}
        and email{" "}
        <p style={{ fontWeight: "700", color: "#2250da", display: "inline" }}>
          {email}
        </p>
      </div>
      {/* <p style={{ fontWeight: "700", color: "#3E3F42" }}>
        Save, please, the password for {name}:{" "}
        <p style={{ fontWeight: "700", color: "#2250da", display: "inline" }}>
          {password}
        </p>
      </p> */}
      <ol className="rounded rounded-modal-user" key="uniqueJivoList">
        <li key="1">
          {" "}
          Save, please, the password for {name}:{" "}
          <Paragraph
            copyable
            style={{
              marginTop: "10px",
              paddingLeft: "5px",
              border: "1px solid #f0f0f0",
              borderRadius: "5px",
              width: "fit-content",
              backgroundColor: "#fff",
            }}
          >
            {" "}
            {password}{" "}
          </Paragraph>
        </li>
      </ol>
    </Modal>
  );
};

export default ModalAddUser;
