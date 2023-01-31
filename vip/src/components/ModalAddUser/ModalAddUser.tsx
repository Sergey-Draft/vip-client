import React, { useState } from "react";
import { Modal } from "antd";

interface ModalAddUserType {
  name: string;
  password: string | null;
  email: string;
}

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
      <p style={{ fontWeight: "700", color: "#3E3F42" }}>
        You create a new user with name{" "}
        <p style={{ fontWeight: "700", color: "#2250da", display: "inline" }}>
          {name}
        </p>{" "}
        and email{" "}
        <p style={{ fontWeight: "700", color: "#2250da", display: "inline" }}>
          {email}
        </p>
      </p>
      <p style={{ fontWeight: "700", color: "#3E3F42" }}>
        Save the password for {name}:{" "}
        <p style={{ fontWeight: "700", color: "#2250da", display: "inline" }}>
          {password}
        </p>
      </p>
    </Modal>
  );
};

export default ModalAddUser;
