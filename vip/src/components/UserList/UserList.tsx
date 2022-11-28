/* eslint-disable @typescript-eslint/no-shadow */
import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { AnyAction } from "redux";
import { ThunkDispatch } from "redux-thunk";

import { useTypedSelector } from "../../hooks/useTypedSelector";
import { fetchUsers } from "../../redux/action-creators/user";
import { AppStateType } from "../../redux/store";

const UserList: React.FC = () => {
  const { users, error, loading } = useTypedSelector(
    (state) => state.userReducer
  );
  const dispatch: ThunkDispatch<AppStateType, never, AnyAction> = useDispatch();

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  return (
    <div>
      {users.map((item) => (
        <div key={item.id}>{item.name}</div>
      ))}
    </div>
  );
};

export default UserList;
