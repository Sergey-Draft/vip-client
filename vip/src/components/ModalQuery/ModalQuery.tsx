import React, { useState } from "react";
import { Button, Input, Modal } from "antd";
import Title from "antd/es/typography/Title";
import FormClickHouse from "../FormClickHouse/FormClickHouse";
import SelectComponent from "../SelectComponent/SelectComponent";

const optionsName = [
  {
    value: "xxx",
    label: "xxx",
  },
  {
    value: "yyy",
    label: "yyy",
  },
  {
    value: "zzz",
    label: "zzz",
  },
];

const optionsFunction = [
  {
    value: "Outliers",
    label: "Outliers",
  },
  {
    value: "Hosted players",
    label: "Hosted players",
  },
];

const ModalClickHouse = () => {
  const [isModalOpen, setIsModalOpen] = useState(true);
  const [inputValue, setInputValue] = useState("");
  const [selectName, setSelectName] = useState<string>("");
  const [selectFunction, setSelectFunction] = useState<string>("");

  console.log("INPUTS", selectName, selectFunction);

  const { TextArea } = Input;

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleFinish = () => {
    setIsModalOpen(false);
    console.log("inputValue", inputValue);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInputValue(event.target.value);
  };

  const handleSelectNameChange = (value: string) => {
    setSelectName(value);
    // console.log(`selected ${value}`);
    // onChange(`selected ${value}`);
  };

  const handleSelectFunctionChange = (value: string) => {
    setSelectFunction(value);
    // console.log(`selected ${value}`);
    // onChange(`selected ${value}`);
  };

  const handleCheckQuery = () => {
    console.log("test query", {
      sqlQuery: inputValue,
      connectionName: selectName,
      connectionFunction: selectFunction,
    });
  };

  return (
    <Modal
      open={isModalOpen}
      onOk={handleOk}
      onCancel={handleCancel}
      width={800}
      footer={[
        <Button key="send" onClick={handleCheckQuery}>
          Test query
        </Button>,
        <Button key="back" onClick={handleCancel}>
          Cancel
        </Button>,
        <Button key="submit" type="primary" onClick={handleFinish}>
          Save
        </Button>,
      ]}
    >
      <Title level={4} style={{ textAlign: "center" }}>
        Connect to a database
      </Title>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "20px",
        }}
      >
        <SelectComponent
          options={optionsName}
          defaultValue="Connection name"
          onChange={handleSelectNameChange}
        />
        <SelectComponent
          options={optionsFunction}
          defaultValue="Function"
          onChange={handleSelectFunctionChange}
          className="select"
        />
      </div>
      <div>
        <Title level={5}>Players list query</Title>

        <TextArea
          rows={6}
          placeholder="SQL Query:"
          onChange={handleInputChange}
          name={inputValue}
        />
      </div>
    </Modal>
  );
};

export default ModalClickHouse;
