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

  const handleSelectChange = (value: string) => {
    console.log(`selected ${value}`);
    // onChange(`selected ${value}`);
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
        <Button key="submit" type="primary" onClick={handleFinish}>
          Save
        </Button>,
      ]}
    >
      <Title level={4} style={{ textAlign: "center" }}>
        Connect to a database
      </Title>
      <div>
        <SelectComponent
          options={optionsName}
          defaultValue="Connection name"
          onChange={handleSelectChange}
        />
        <SelectComponent
          options={optionsFunction}
          defaultValue="Function"
          onChange={handleSelectChange}
        />
      </div>
      <div>
        <Title level={5}>Players list query</Title>

        <TextArea
          rows={4}
          placeholder="SQL Query:"
          onChange={handleInputChange}
          name={inputValue}
        />
      </div>
    </Modal>
  );
};

export default ModalClickHouse;

// import { Button, Input, Modal } from "antd";
// import Title from "antd/es/typography/Title";
// import React from "react";
// import FormClickHouse from "../FormClickHouse/FormClickHouse";

// const ModalQuery = () => {
//   console.log();
//   return (
//     <Modal
//       // title="Connect to a database"
//       open={isModalOpen}
//       onOk={handleOk}
//       onCancel={handleCancel}
//       footer={
//         !isSecondModalOpen
//           ? [
//               <Button key="back" onClick={handleCancel}>
//                 Cancel
//               </Button>,
//               <Button key="submit" type="primary" onClick={handleOk}>
//                 Ok
//               </Button>,
//             ]
//           : [
//               <Button key="back" onClick={handleCancel}>
//                 Cancel
//               </Button>,
//               <Button key="submit" type="primary" onClick={handleFinish}>
//                 Finish
//               </Button>,
//             ]
//       }
//     >
//       <Title level={4} style={{ textAlign: "center" }}>
//         Connect to a database
//       </Title>
//       {!isSecondModalOpen ? (
//         <div>
//           <Title level={5}>Clickhouse connection settings</Title>
//           <FormClickHouse />
//         </div>
//       ) : (
//         <div>
//           <Title level={5}>Players list query</Title>
//           <Input
//             placeholder="SQL Query:"
//             onChange={handleInputChange}
//             name={inputValue}
//           />
//         </div>
//       )}
//     </Modal>
//   );
// };

// export default ModalQuery;
