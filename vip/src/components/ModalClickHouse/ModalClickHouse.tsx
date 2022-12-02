import React, { useState } from "react";
import { Button, Input, Modal } from "antd";
import Title from "antd/es/typography/Title";
import FormClickHouse from "../FormClickHouse/FormClickHouse";

const ModalClickHouse = () => {
  const [isModalOpen, setIsModalOpen] = useState(true);
  const [isSecondModalOpen, setIsSecondModalOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");

  const handleOk = () => {
    setIsSecondModalOpen(true);
  };

  const handleFinish = () => {
    setIsModalOpen(false);
    console.log("inputValue", inputValue);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(event.target.value);
  };

  return (
    <Modal
      // title="Connect to a database"
      open={isModalOpen}
      onOk={handleOk}
      onCancel={handleCancel}
      footer={
        !isSecondModalOpen
          ? [
              <Button key="back" onClick={handleCancel}>
                Cancel
              </Button>,
              <Button key="submit" type="primary" onClick={handleOk}>
                Next
              </Button>,
            ]
          : [
              <Button key="back" onClick={handleCancel}>
                Cancel
              </Button>,
              <Button key="submit" type="primary" onClick={handleFinish}>
                Finish
              </Button>,
            ]
      }
    >
      <Title level={4} style={{ textAlign: "center" }}>
        Connect to a database
      </Title>
      {!isSecondModalOpen ? (
        <div>
          <Title level={5}>Clickhouse connection settings</Title>
          <FormClickHouse />
        </div>
      ) : (
        <div>
          <Title level={5}>Players list query</Title>
          <Input
            placeholder="SQL Query:"
            onChange={handleInputChange}
            name={inputValue}
          />
        </div>
      )}
    </Modal>
  );
};

export default ModalClickHouse;
