/* eslint-disable react/prop-types */
import React, { useState } from "react";
import { Button, Modal } from "antd";
import Title from "antd/es/typography/Title";
import { ThunkDispatch } from "redux-thunk";
import { AnyAction } from "redux";
import { useDispatch } from "react-redux";
import FormClickHouse from "../FormClickHouse/FormClickHouse";
import { AppStateType } from "../../redux/store";
import {
  sendConnections,
  updateConnections,
} from "../../redux/action-creators/connections";

const ModalClickHouse = ({ dataForEditDatabase, isUpdate, click }: any) => {
  const [isModalOpen, setIsModalOpen] = useState(true);
  const [formData, setFormData] = useState<null | Record<string, unknown>>(
    null
  );

  console.log("isUpdate >>>>>>>>", isUpdate);

  const dispatch: ThunkDispatch<AppStateType, never, AnyAction> = useDispatch();

  const handleOk = () => {
    setIsModalOpen(false);

    dispatch(sendConnections(formData));
    console.log("SEND TO SERVER", formData);
  };

  const handleUpdate = () => {
    setIsModalOpen(false);
    console.log("UPDATE");
    dispatch(updateConnections(formData));
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const dataConnection = (data: any) => {
    setFormData(data);
  };

  return (
    <Modal
      open={isModalOpen}
      onOk={handleOk}
      onCancel={handleCancel}
      footer={
        isUpdate
          ? [
              <Button key="back" onClick={handleCancel}>
                Cancel
              </Button>,
              <Button
                key="submit"
                type="primary"
                onClick={handleUpdate}
                disabled={!formData}
              >
                Update
              </Button>,
            ]
          : [
              <Button key="back" onClick={handleCancel}>
                Cancel
              </Button>,
              <Button
                key="submit"
                type="primary"
                onClick={handleOk}
                disabled={!formData}
              >
                Save
              </Button>,
            ]
      }
    >
      <Title level={4} style={{ textAlign: "center" }}>
        Connect to Clickhouse
      </Title>

      <div>
        {/* <Title level={5}>Clickhouse connection settings</Title> */}
        <FormClickHouse
          dataConnection={dataConnection}
          dataForEditDatabase={dataForEditDatabase}
          click={click}
        />
      </div>
    </Modal>
  );
};

export default ModalClickHouse;
