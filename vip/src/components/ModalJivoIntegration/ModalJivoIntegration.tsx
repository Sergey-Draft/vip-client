/* eslint-disable react/prop-types */
import React, { useState } from "react";
import { Button, Form, Input, Modal } from "antd";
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

interface ModalJivoTypes {
  uniqueJivoURL: {
    URL: string;
    error: string;
  };
}

const ModalJivoIntegration: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(true);
  const [connectionName, setConnectionName] = useState<string>("");
  const [testResult, setTestResult] = useState("");
  const [saveResult, setSaveResult] = useState("");

  const connector_type = "jivosite";

  const [uniqueJivoURL, setJivoURL] = useState({
    URL: "",
    error: "",
  });

  React.useEffect (()=> {
    connectionsApi
      .getJivoURL()
      .then((response) => {
        setJivoURL((prev) => ({ ...prev, URL: response.data }));
        console.log("jivodata", uniqueJivoURL);
      })

      .catch((error) => {
        setJivoURL((prev) => ({ ...prev, error: error.message }));
        console.log("jivodata", uniqueJivoURL);
      });
  },[])

  const dispatch: ThunkDispatch<AppStateType, never, AnyAction> = useDispatch();

  const handleOk = () => {
    // setIsModalOpen(false);
    // connectionsApi
    //   .getJivoID()
    //   .then((data) => {
    //     setJivoData((prev) => ({ ...prev, uniqueID: data.data }));
    //     console.log("jivodata", jivoData);
    //   })
    //   .catch((error) => {
    //     setJivoData((prev) => ({ ...prev, error: error.message }));
    //     console.log("jivodata", jivoData);
    //   });
  };

  const handleCancel = () => {
    connectionsApi.removeJivoURL({url:uniqueJivoURL.URL})
    setIsModalOpen(false);
    // removeJivoURL({
    //   URL: "",
    //   error: "",
    // });
  };
  const handleTest = () => {
    console.log("i am the test");
    connectionsApi.testConnections({connection_name: connectionName, connector_type})
    .then(data => setTestResult(data.data))
  };

  const handleSave = () => {
    console.log("i am the save");
    const formData = new FormData()
    formData.append("connection_name", connectionName);
    formData.append("connector_type", connector_type);
    dispatch(sendConnections(formData)) 
    // .then(data => setSaveResult(data.data))
  }

  return (
    <Modal
      open={isModalOpen}
      onOk={handleOk}
      onCancel={handleCancel}
      footer={ testResult? [
        <Button key="save" onClick={handleSave} >
        Save
      </Button>,
      ] : [
              <Button key="test" onClick={handleTest}>
                test jivo
              </Button>,
            ]
      }
    >
      <Title level={4} style={{ textAlign: "center" }}>
        Connect to Jivosite
      </Title>

      <div>
        {uniqueJivoURL.error && <p>{uniqueJivoURL.error}</p>}
        {uniqueJivoURL.URL && (
          <>
            <p>You need to set up jivo integration</p>
            <p>Enter connection name:</p>
            <div style={{ display: "flex", flexDirection: "row" }}>
              connection name:{" "}
              <Input
                style={{ width: "80%" }}
                value={connectionName}
                status={connectionName ? undefined : "error"}
                placeholder="connection name"
                required
                onChange={(e) => {
                  setConnectionName(e.target.value);
                  console.log(connectionName);
                }}
              />
            </div>
            <p>
              {" "}
              You must specify in your jivo application. The url of our system
              with a unique identifier: {uniqueJivoURL.URL}
            </p>
            <p> jivo api instruction: </p>
            <p> integration settings for developers :</p>
          </>
        )}
      </div>
    </Modal>
  );
};

export default ModalJivoIntegration;
