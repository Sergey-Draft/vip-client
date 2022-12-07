/* eslint-disable react/prop-types */
import React, { useState } from "react";
import { Button, Modal } from "antd";
import Title from "antd/es/typography/Title";
import { ThunkDispatch } from "redux-thunk";
import { AnyAction } from "redux";
import { useDispatch } from "react-redux";
import FormClickHouse from "../FormClickHouse/FormClickHouse";
import { AppStateType } from "../../redux/store";
import { sendConnections } from "../../redux/action-creators/connections";

const ModalClickHouse = () => {
  const [isModalOpen, setIsModalOpen] = useState(true);

  const dispatch: ThunkDispatch<AppStateType, never, AnyAction> = useDispatch();

  const handleOk = () => {
    setIsModalOpen(false);
    const result = {
      save_connection: {
        connector: "clickhouse",
        connection_name: "bla bla",
        host: "31.25.33",
        port: "8123",
        database: "players_bla",
        user: "ludmila_ll",
        password: "lkjh23k4hk23jbgei7236-234rn-lk32",
      },
    };
    dispatch(sendConnections(result));
    console.log("SEND TO SERVER", result);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  return (
    <Modal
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
