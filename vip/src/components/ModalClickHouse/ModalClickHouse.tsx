import React, { useState } from "react";
import { Button, Modal } from "antd";
import Title from "antd/es/typography/Title";
import FormClickHouse from "../FormClickHouse/FormClickHouse";

const ModalClickHouse = () => {
  const [isModalOpen, setIsModalOpen] = useState(true);

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  return (
    <Modal
      // title="Connect to a database"
      open={isModalOpen}
      onOk={handleOk}
      onCancel={handleCancel}
      footer={[
        <Button key="back" onClick={handleCancel}>
          Cancel
        </Button>,
        <Button key="submit" type="primary" onClick={handleOk}>
          Ok
        </Button>,
      ]}
    >
      <Title level={4} style={{ textAlign: "center" }}>
        Connect to a database
      </Title>

      <div>
        <Title level={5}>Clickhouse connection settings</Title>
        <FormClickHouse />
      </div>
    </Modal>
  );
};

export default ModalClickHouse;
