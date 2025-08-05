import React from "react";

const UserList = ({ users = [], onUserDeleted }) => {
    const handleDelete = (userId) => {
        if (!onUserDeleted || typeof onUserDeleted !== 'function') {
            console.error('onUserDeleted function is not provided');
            return;
        }
        
        if (window.confirm('Are you sure you want to delete this user?')) {
            onUserDeleted(userId);
        }
    };

    const userList = Array.isArray(users) ? users : [];
    console.log('UserList received:', userList, 'Type:', typeof users);

    return (
        <div>
            <h3>User List</h3>
            {userList.length === 0 ? (
                <p className="no-users-message">No users found.</p>
            ) : (
                <ul className="user-list">
                    {userList.map((user) => (
                        <li key={user.id} className="user-item">
                            <span className="user-info">
                                {user.name} - {user.age} years old
                            </span>
                            <button 
                                className="delete-button"
                                onClick={() => handleDelete(user.id)}
                                disabled={!onUserDeleted || typeof onUserDeleted !== 'function'}
                            >
                                Delete
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}; 

export default UserList;