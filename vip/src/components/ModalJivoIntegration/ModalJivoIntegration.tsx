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
import { connectionsApi } from "../../api";

const ModalJivoIntegration = () => {
  const [isModalOpen, setIsModalOpen] = useState(true);
  const [formData, setFormData] = useState<null | Record<string, unknown>>(
    null
  );

  const [jivoData, setJivoData] = React.useState({
    uniqueID: "",
    error: "",
    test: "",
  });

  const dispatch: ThunkDispatch<AppStateType, never, AnyAction> = useDispatch();

  const handleOk = () => {
    // setIsModalOpen(false);
    connectionsApi
      .getJivoID()
      .then((data) => {
        setJivoData((prev) => ({ ...prev, uniqueID: data.data }));
        console.log("jivodata", jivoData);
      })

      .catch((error) => {
        setJivoData((prev) => ({ ...prev, error: error.message }));
        console.log("jivodata", jivoData);
      });
  };

  const handleCancel = () => {
    setJivoData({
      uniqueID: "",
      error: "",
      test: "",
    })
    setIsModalOpen(false);
  };

  const dataConnection = (data: any) => {
    setFormData(data);
  };

  const handleTest = () => {
    console.log('i am the test')
  }

  return (
    <Modal
      open={isModalOpen}
      onOk={handleOk}
      onCancel={handleCancel}
      footer= {
        
        (jivoData.uniqueID || jivoData.error)? [
          <Button key="test" onClick={handleTest}>
          test jivosite
        </Button>,
        ]:
        [
        <Button key="back" onClick={handleCancel}>
          Cancel
        </Button>,
        <Button key="get-id" type="primary" onClick={handleOk}>
          Get url with uniqueID
        </Button>,
      ]}
    >
      <Title level={4} style={{ textAlign: "center" }}>
        Connect to Jivosite
      </Title>

      <div>
        {jivoData.uniqueID || jivoData.error ? 
              <p> your url : {jivoData.uniqueID || jivoData.error}  </p>  :<><p>
             You must specify in your jivo application ( integration settings for
            developers ) the url of our system with a unique identifier:
          </p><p>https://acit.by/api/v1/jivosite/uniqueID</p></>  
        }

      </div>

    </Modal>
  );
};

export default ModalJivoIntegration;
