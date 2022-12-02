import React, { useState } from "react";
import { Button, Modal } from "antd";
import Title from "antd/es/typography/Title";
import FormClickHouse from "../FormClickHouse/FormClickHouse";

const ModalClickHouse = () => {
  const [isModalOpen, setIsModalOpen] = useState(true);

  //   const showModal = () => {
  //     setIsModalOpen(true);
  //   };

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      {/* <Button type="primary" onClick={showModal}>
        Open Modal
      </Button> */}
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
            Next
          </Button>,
        ]}
      >
        <Title level={4} style={{ textAlign: "center" }}>
          Connect to a database
        </Title>
        <Title level={5}>Clickhouse connection settings</Title>
        <FormClickHouse />
      </Modal>
    </>
  );
};

export default ModalClickHouse;
