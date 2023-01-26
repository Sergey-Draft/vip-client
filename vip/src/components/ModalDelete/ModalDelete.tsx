/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect } from "react";
import { Button, Modal, Select } from "antd";
import Title from "antd/es/skeleton/Title";

const ModalDelete: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(true);
  const [selectValue, setSelectValue] = useState("");

  //   useEffect(() => {
  //     setIsModalOpen(!isModalDelete);
  //   }, [isModalDelete]);

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const handleChange = (value: string) => {
    console.log(`selected ${value}`);
    setSelectValue(value);
  };

  const handleDelete = () => {
    setIsModalOpen(false);
    console.log("dsfsdf");
  };

  return (
    <Modal
      title="Deleting hosted"
      open={isModalOpen}
      onOk={handleOk}
      onCancel={handleCancel}
      footer={[
        <div
          key="1"
          style={{
            display: "flex",
            justifyContent: "end",
            alignItems: "center",
          }}
        >
          <Button key="send" type="primary" onClick={handleDelete}>
            Delete
          </Button>
        </div>,
      ]}
    >
      <p style={{ fontWeight: "700", color: "#3E3F42" }}>
        This user has 29 players.
      </p>
      <p style={{ fontWeight: "700", color: "#3E3F42" }}>
        Do you want to remove or assign the players to new host?
      </p>
      <Select
        defaultValue="lucy"
        style={{ width: 250, margin: "0 auto", display: "block" }}
        onChange={handleChange}
        options={[
          { value: "0", label: "Remove assignment" },
          { value: "lucy", label: "Lucy" },
          { value: "Yiminghe", label: "yiminghe" },
        ]}
      />
      {selectValue === "0" && (
        <p style={{ fontWeight: "700", color: "#ec2546" }}>
          Players will be left without a host!
        </p>
      )}
    </Modal>
  );
};

export default ModalDelete;
