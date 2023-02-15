/* eslint-disable react/prop-types */
import React, { useState } from "react";
import { Button, Input, Modal } from "antd";
import TextArea from "antd/es/input/TextArea";
import Title from "antd/es/typography/Title";
import { ThunkDispatch } from "redux-thunk";
import { AnyAction } from "redux";
import { useDispatch } from "react-redux";
import { AppStateType } from "../../redux/store";
import {
  sendConnections,
  testConnections,
  updateConnections,
} from "../../redux/action-creators/connections";
import { useTypedSelector } from "../../hooks/useTypedSelector";
import { BIGQUERY } from "../../helpers/ConnectorTypes";

interface ModalBigQueryPropsType {
  dataForEditDatabase: any;
  isUpdate: boolean;
}

const ModalBigQuery = ({
  dataForEditDatabase,
  isUpdate,
}: ModalBigQueryPropsType) => {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(true);
  const [inputValue, setInputValue] = useState<string>("");
  // const [inputConnectorType, setInputConnectorType] = useState<string>("");
  const [inputConnectorName, setInputConnectorName] = useState<string>("");
  const [inputProjectId, setInputProjectId] = useState<string>("");
  const [testAnswer, setTestAnswer] = useState<boolean>(false);

  const { answer } = useTypedSelector((state) => state.connections);

  const dispatch: ThunkDispatch<AppStateType, never, AnyAction> = useDispatch();

  console.log("dataForEditDatabase", dataForEditDatabase);

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInputValue(event.target.value);
  };

  const handleTestQuery = () => {
    const testBigQueryResult = {
      connector_type: BIGQUERY,
      connection_name: inputConnectorName,
      data: {
        credentials: inputValue,
        project_id: inputProjectId,
      },
    };

    console.log("testBigQueryResult", testBigQueryResult);

    dispatch(testConnections(testBigQueryResult));
    setTestAnswer(true);
  };

  const handleFinish = () => {
    setIsModalOpen(false);

    const sendBigQueryResult = {
      connector_type: BIGQUERY,
      connection_name: inputConnectorName,
      data: {
        credentials: inputValue,
        project_id: inputProjectId,
      },
    };

    dispatch(sendConnections(sendBigQueryResult));
  };

  const handleUpdate = () => {
    setIsModalOpen(false);

    // const updateQueryResult = {
    //   connector_type: BIGQUERY,
    //   connection_name:
    //     inputConnectorName || dataForEditDatabase.connection_name,
    //   data: {
    //     credentials: inputValue || dataForEditDatabase.data.credentials,
    //     project_id: inputProjectId || dataForEditDatabase.data.project_id,
    //   },
    //   connection_id: dataForEditDatabase.connection_id,
    // };
    const updateQueryResult = {
      connector_type: BIGQUERY,
      connection_name:
        inputConnectorName || dataForEditDatabase?.connection_name,
      data: {
        credentials: inputValue || dataForEditDatabase?.data.credentials,
        project_id: inputProjectId || dataForEditDatabase?.data.project_id,
      },
      connection_id: dataForEditDatabase.connection_id,
    };

    // const updateQueryResult = {
    //   sql_query: inputValue,
    //   connection_name: dataForEditQuery?.connection_name,
    //   connection_function: dataForEditQuery?.connection_function,
    //   connection_id: dataForEditQuery?.connection_id,
    //   function_id: dataForEditQuery?.function_id,
    //   date: moment().format(),
    //   valid: true,
    // };

    dispatch(updateConnections(updateQueryResult));
  };

  // const handleConnectorTypeInputChange = (
  //   event: React.ChangeEvent<HTMLInputElement>
  // ) => {
  //   setInputConnectorType(event.target.value);
  // };

  const handleConnectorNameInputChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setInputConnectorName(event.target.value);
  };

  const handleProjectIdInputChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setInputProjectId(event.target.value);
  };

  return (
    <Modal
      open={isModalOpen}
      onOk={handleOk}
      onCancel={handleCancel}
      width={800}
      footer={[
        <div
          key="1"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Button key="send" type="primary" onClick={handleTestQuery}>
            Test query
          </Button>

          <div>
            <Button key="back" onClick={handleCancel}>
              Cancel
            </Button>

            {isUpdate ? (
              <Button key="submit" type="primary" onClick={handleUpdate}>
                Update
              </Button>
            ) : (
              <Button
                key="submit"
                type="primary"
                onClick={handleFinish}
                disabled={!inputValue || !inputConnectorName || !inputProjectId}
              >
                Save
              </Button>
            )}
          </div>
        </div>,
      ]}
    >
      <Title level={4} style={{ textAlign: "center" }}>
        Connect to a BigQuery
      </Title>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "20px",
        }}
      >
        <Input
          key={2}
          defaultValue={
            dataForEditDatabase ? dataForEditDatabase.connection_name : ""
          }
          placeholder="Enter the connector name"
          name={inputConnectorName}
          onChange={handleConnectorNameInputChange}
          style={{ width: 200 }}
        />
        <Input
          key={3}
          defaultValue={
            dataForEditDatabase ? dataForEditDatabase.data.project_id : ""
          }
          placeholder="Enter the project id"
          name={inputProjectId}
          onChange={handleProjectIdInputChange}
          style={{ width: 200 }}
        />
      </div>
      <div>
        <TextArea
          style={{ marginTop: "20px" }}
          rows={20}
          defaultValue={
            dataForEditDatabase ? dataForEditDatabase.data.credentials : ""
          }
          placeholder="Enter credentials:"
          onChange={handleInputChange}
          name={inputValue}
        />
        {testAnswer && (
          <div className="text__form">{`Answer from server: ${answer}`}</div>
        )}
      </div>
    </Modal>
  );
};

export default ModalBigQuery;
