/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect } from "react";
import { Button, Modal } from "antd";

const ModalDelete: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(true);

  //   useEffect(() => {
  //     setIsModalOpen(!isModalDelete);
  //   }, [isModalDelete]);

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  return (
    <Modal
      title="Basic Modal"
      open={isModalOpen}
      onOk={handleOk}
      onCancel={handleCancel}
    >
      <p>Some contents...</p>
      <p>Some contents...</p>
      <p>Some contents...</p>
    </Modal>
  );
};

export default ModalDelete;
