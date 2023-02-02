import React, { useState } from "react";
import { Button, Input, Modal } from "antd";
import TextArea from "antd/es/input/TextArea";
import Title from "antd/es/typography/Title";

const ModalBigQuery = () => {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(true);
  const [inputValue, setInputValue] = useState<string>("");
  const [inputConnectorType, setInputConnectorType] = useState<string>("");
  const [inputConnectorName, setInputConnectorName] = useState<string>("");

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
    console.log("Test Query");
    // const testQueryResult = {
    //   sql_query: inputValue,
    //   connection_name: selectName.label,
    //   connection_function: selectFunction,
    //   connection_id: selectName.value || dataForEditQuery?.connection_id,
    //   date: moment().format(),
    //   valid: true,
    //   function_id: "" || dataForEditQuery?.function_id,
    // };

    // dispatch(testQuery(testQueryResult));
    // setTestAnswer(true);
  };

  const handleFinish = () => {
    // const testQueryResult = {
    //   sql_query: inputValue,
    //   connection_name: selectName.label,
    //   connection_function: selectFunction,
    //   connection_id: selectName.value,
    //   date: moment().format(),
    //   valid: true,
    // };

    // dispatch(saveQuery(testQueryResult));
    setIsModalOpen(false);
  };

  const handleUpdate = () => {
    setIsModalOpen(false);

    // const updateQueryResult = {
    //   sql_query: inputValue,
    //   connection_name: dataForEditQuery?.connection_name,
    //   connection_function: dataForEditQuery?.connection_function,
    //   connection_id: dataForEditQuery?.connection_id,
    //   function_id: dataForEditQuery?.function_id,
    //   date: moment().format(),
    //   valid: true,
    // };

    // dispatch(updateQueries(updateQueryResult));
  };

  const handleConnectorTypeInputChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setInputConnectorType(event.target.value);
  };

  const handleConnectorNameInputChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setInputConnectorName(event.target.value);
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

            {/* {isUpdate ? (
              <Button key="submit" type="primary" onClick={handleUpdate}>
                Update
              </Button>
            ) : ( */}
            <Button key="submit" type="primary" onClick={handleFinish}>
              Save
            </Button>
            {/* )} */}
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
          placeholder="Enter the connector type"
          name={inputConnectorType}
          onChange={handleConnectorTypeInputChange}
          style={{ width: 200 }}
        />
        <Input
          placeholder="Enter the connector name"
          name={inputConnectorName}
          onChange={handleConnectorNameInputChange}
          style={{ width: 200 }}
        />
      </div>
      <div>
        <TextArea
          style={{ marginTop: "20px" }}
          rows={6}
          //   defaultValue="Enter credentials"
          placeholder="Enter credentials:"
          onChange={handleInputChange}
          name={inputValue}
        />
        {/* {testAnswer && (
          <div className="text__form">{`Answer from server: ${answer}`}</div>
        )} */}
      </div>
    </Modal>
  );
};

export default ModalBigQuery;
