import React, { useEffect, useState } from "react";
import { getUsersList } from "../api/apiClient";

function UserList() {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const res = await getUsersList();
                setUsers(res.data);
            } catch (err) {
                console.error("Error fetching users:", err);
            }
        };
        fetchUsers();
    }, []);

    return (
        <div style={{ padding: "20px" }}>
            <h2>All Users</h2>
            <ul>
                {users.map(u => (
                    <li key={u.id}>{u.name} - {u.email}</li>
                ))}
            </ul>
        </div>
    );
}

export default UserList;
