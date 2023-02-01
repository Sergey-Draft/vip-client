/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect } from "react";
import { Button, Modal, Select } from "antd";
import { ThunkDispatch } from "redux-thunk";
import { AnyAction } from "redux";
import { useDispatch } from "react-redux";
import { AppStateType } from "../../redux/store";
import { useTypedSelector } from "../../hooks/useTypedSelector";
import { fetchEntities } from "../../redux/action-creators/entities";
import { deleteUser } from "../../redux/action-creators/managementUsers";

interface ModalDeletePropsType {
  infoDeleteUser: any;
}

const ModalDelete = ({ infoDeleteUser }: ModalDeletePropsType) => {
  const [isModalOpen, setIsModalOpen] = useState(true);
  const [selectValue, setSelectValue] = useState("");

  const dispatch: ThunkDispatch<AppStateType, never, AnyAction> = useDispatch();

  useEffect(() => {
    dispatch(fetchEntities());
  }, []);

  const { managers } = useTypedSelector((state) => state.unique);
  const newManagers = [{ value: "", label: "Remove assingment" }, ...managers];
  console.log("newManagers", newManagers);

  console.log("managers", managers);

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const handleChange = (value: string) => {
    console.log(`selected ${value}`);
    setSelectValue(value);
  };

  const handleDelete = () => {
    setIsModalOpen(false);
    const deleteUserInfo = selectValue
      ? {
          user_id: infoDeleteUser.user_id,
          appointment: true,
          appointment_id: selectValue,
        }
      : {
          user_id: infoDeleteUser.user_id,
          appointment: false,
          appointment_id: "",
        };

    dispatch(deleteUser(deleteUserInfo));
    console.log("deleteUserInfo >>>>>>>>>>>", deleteUserInfo);
  };

  return (
    <Modal
      title="Deleting hosted"
      open={isModalOpen}
      onOk={handleOk}
      onCancel={handleCancel}
      footer={[
        <div
          key="1"
          style={{
            display: "flex",
            justifyContent: "end",
            alignItems: "center",
          }}
        >
          <Button key="send" type="primary" onClick={handleDelete}>
            Delete
          </Button>
        </div>,
      ]}
    >
      <p style={{ fontWeight: "700", color: "#3E3F42" }}>
        This user has {infoDeleteUser.count_players} players.
      </p>
      <p style={{ fontWeight: "700", color: "#3E3F42" }}>
        Do you want to remove or assign the players to new host?
      </p>
      <Select
        defaultValue="Choose, please"
        style={{ width: 250, margin: "0 auto", display: "block" }}
        onChange={handleChange}
        options={newManagers}
      />
      {selectValue === "" && (
        <p style={{ fontWeight: "700", color: "#ec2546" }}>
          Players will be left without a host!
        </p>
      )}
    </Modal>
  );
};

export default ModalDelete;
