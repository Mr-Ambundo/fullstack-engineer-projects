import './Meza.css';
import { useState, useEffect } from 'react';

export default function Meza(props) {

    const [username, setUsername] = useState("");
    const [showInput, setShowInput] = useState(false);
    const [editingUserId, setEditingUserId] = useState(null);
    const [editingName, setEditingName] = useState("");
    
    const handleEditClick = (user) => {
        if (editingUserId === user.id) {
            // Save edit
            props.onEditUser({ ...user, name: editingName });
            setEditingUserId(null);
            setEditingName("");
        } else {
            // Enter edit mode
            setEditingUserId(user.id);
            setEditingName(user.name);
        }
    };
    
    return (
        <>
        <div className="meza">
        <div className="meza-header">
            <h1 className="meza-title">User table</h1>
            <button className="meza-refresh-btn" onClick={props.onRefresh} title="Refresh">🔄</button>
        </div>
        {showInput && (
            <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoFocus
            />
        )}
        <button className="meza-add-btn" onClick={() => {
            if (showInput) {
                props.onAddUser(username);
                setUsername("");
                setShowInput(false);
            } else {
                setShowInput(true);
            }
        }}>{showInput ? "+ Add User" : "+ Add User"}</button>
        <ul className='meza-users-list'>{(props.users || []).map(user => (
            <li key={user.id} className="meza-user-item">
                <span className="meza-user-id" >{user.id}</span>
                {editingUserId === user.id ? (
                    <input
                        type="text"
                        className="meza-edit-input"
                        value={editingName}
                        onChange={(e) => setEditingName(e.target.value)}
                        autoFocus
                    />
                ) : (
                    <span className="meza-user-name" >{user.name}</span>
                )}
                <button className="meza-edit-btn" onClick={() => handleEditClick(user)}>
                    {editingUserId === user.id ? "✓" : "+"}
                </button>
                <button className="meza-delete-btn" onClick={() => props.onDeleteUser(user)}>-</button>
                </li>
        ))}</ul>
        </div>
        </>
    )

};


