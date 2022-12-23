/* eslint-disable react/prop-types */
import React, { useState } from "react";
import "./ModalJivoIntegration.scss";
import { Button, Input, Modal, Tooltip, Typography } from "antd";
import Title from "antd/es/typography/Title";
import { ThunkDispatch } from "redux-thunk";
import { AnyAction } from "redux";
import { useDispatch } from "react-redux";
import {
  ArrowRightOutlined,
  CopyOutlined,
  SwapRightOutlined,
} from "@ant-design/icons";
import { AppStateType } from "../../redux/store";
import {
  sendConnections,
  updateConnections,
} from "../../redux/action-creators/connections";
import { connectionsApi } from "../../api";

const { Paragraph } = Typography;

interface ModalJivoTypes {
  uniqueJivoURL: {
    URL: string;
    error: string;
  };
}

const ModalJivoIntegration: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(true);
  const [connectionName, setConnectionName] = useState<string>("");
  const [connectionNameError, setError] = useState<boolean>(false);
  const [testResult, setTestResult] = useState("");
  const [saveResult, setSaveResult] = useState({});

  const connector_type = "jivosite";

  const [uniqueJivoURL, setJivoURL] = useState({
    URL: "",
    error: "",
  });

  React.useEffect(() => {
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
  }, []);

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
    // connectionsApi.removeJivoURL({ url: uniqueJivoURL.URL });
    setTestResult("")
    setIsModalOpen(false);
    
  };
  const handleTest = () => {
    if (!connectionName) {
      setError(true);
      return;
    }
    console.log("i am the test");
    connectionsApi
      .testConnections({ connection_name: connectionName, connector_type })
      .then((data) => setTestResult(data.data));
  };

  const handleSave = () => {
    console.log("i am the save");
    const formData = new FormData();
    formData.append("connection_name", connectionName);
    formData.append("connector_type", connector_type);
    dispatch(sendConnections(formData));
    setSaveResult(formData);
  };

  return (
    <Modal
      open={isModalOpen}
      onOk={handleOk}
      onCancel={handleCancel}
      footer={
        testResult
          ? [
              <Button key="Cancel" onClick={handleCancel}>
                Cancel
              </Button>,
              <Button key="Save" onClick={handleSave} type="primary">
                Save
              </Button>,
            ]
          : [
              <div
                style={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "space-between",
                }}
              >
                <div>After that we have to test the connection</div>
                <Button key="test" onClick={handleTest} type="primary">
                  test jivo
                </Button>
              </div>,
            ]
      }
    >
      <Title level={4} style={{ textAlign: "center" }}>
        <h2>You need to set up jivo integration</h2>
      </Title>

      <div>
        {uniqueJivoURL.error && <p>{uniqueJivoURL.error}</p>}
        {uniqueJivoURL.URL && (
          <ol className="rounded">
            <li>
              {" "}
              <div>Enter connection name:</div>
              <div style={{ display: "flex", flexDirection: "row" }}>
                connection name:{" "}
                <Input
                  style={{ width: "80%" }}
                  value={connectionName}
                  status={connectionNameError ? "error" : undefined}
                  placeholder="connection name"
                  // required
                  onChange={(e) => {
                    if (e.target.value) {
                      setError(false);
                    }
                    setConnectionName(e.target.value);
                    console.log(connectionName);
                  }}
                />
              </div>
            </li>
            <li>
              {" "}
              You need to specify the url of our system in your application. You
              unique URL is :{" "}
              <Paragraph
                copyable
                style={{
                  border: "1px solid #f0f0f0",
                  borderRadius: "5px",
                  width: "fit-content",
                  backgroundColor: "#fff",
                }}
              >
                {" "}
                {uniqueJivoURL.URL}{" "}
              </Paragraph>
            </li>
            <li>
              link to documentation on setting identifier :
              <Button
                type="link"
                target="_blank"
                href="https://www.jivochat.com/docs/widget#setusertoken"
              >
                {" "}
                Go {"---->"}
              </Button>{" "}
            </li>
            <li>
              link to integration settings page :
              <Button type="link" href="https://app.jivo.ru/settings/channels" target="_blank">
                {" "}
                Go {"---->"}
              </Button>{" "}
            </li>
          </ol>
        )}
        {testResult !== "" ? (
          <div style={{ textAlign: "center" }}>
            It&apos;s okay! now you can save the connection or cancel it.
          </div>
        ) : (
          <div>{uniqueJivoURL.error}</div>
        )}
      </div>
    </Modal>
  );
};

export default ModalJivoIntegration;
