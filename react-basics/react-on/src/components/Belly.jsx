import Kichwa from './Kichwa';
import Meza from './Meza';
import './Belly.css';
import { useState, useEffect } from "react";


export default function Belly() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    const response = await fetch("http://localhost:2500/users");
    const users = await response.json();
    setUsers(users);
  };

  const onEditUser = async (user) => {
    await fetch(`http://localhost:2500/users/${user.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name: user.name })
    });

    loadUsers();
  };

  const onDeleteUser = async (user) => {
    await fetch(`http://localhost:2500/users/${user.id}`, {
      method: "DELETE"
    });

    loadUsers();
  };

  const onAddUser = async (username) => {
    if (username !== "") {
      await fetch("http://localhost:2500/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ name: username })
      });
      loadUsers();
    }
  };

  return (
    <>
      <Kichwa />
      <div className="main-body">
        <Meza
          users={users}
          onEditUser={onEditUser}
          onDeleteUser={onDeleteUser}
          onAddUser={onAddUser}
          onRefresh={loadUsers}
        />
      </div>
    </>
  );

}