/* eslint-disable @typescript-eslint/no-shadow */
import React, { useEffect } from "react";
import { useDispatch } from "react-redux";

import { useTypedSelector } from "../../hooks/useTypedSelector";
import { fetchUsers } from "../../redux/action-creators/user";

const UserList: React.FC = () => {
  const { users, error, loading } = useTypedSelector(
    (state) => state.userReducer
  );
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchUsers());
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  return (
    <div>
      {users.map((item) => (
        <div>{item.name}</div>
      ))}
    </div>
  );
};

export default UserList;
