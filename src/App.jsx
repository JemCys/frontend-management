import React,  { useEffect, useState } from 'react';
import UserForm from './components/UserForm';
import UserList from './components/UserList';
import { getUsers, deleteUser } from './services/userService';

function App() {
    const [users, setUsers] = useState([]);

    
    useEffect(() => {
        console.log('Users state:', users.length, 'users loaded');
    }, [users]);

    const fetchUsers = async () => {
       try {
           console.log('Fetching users...');
           const data = await getUsers();
           console.log('API response:', data);
           
          
           const userArray = Array.isArray(data) ? data : [];
           setUsers(userArray);
       } catch (error) {
           console.error('Error fetching users:', error);
           setUsers([]); 
       }
    }; 

    const handleUserCreated = (newUser) => {
        console.log('User created:', newUser);
        setUsers((prevUsers) => [...prevUsers, newUser]);
    };

    const handleUserDeleted = async (userId) => {
        try {
            console.log('Deleting user ID:', userId);
            await deleteUser(userId);
            setUsers((prevUsers) => prevUsers.filter(user => user.id !== userId));
        } catch (error) {
            console.error('Error deleting user:', error);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    return (
      <div className="app-container">
        <h1>User Management</h1>
        <div className="user-form-container">
          <UserForm onUserCreated={handleUserCreated} />
        </div>
        <div className="user-list-container">
          <UserList users={users} onUserDeleted={handleUserDeleted} />
        </div>
      </div>
    );
};

export default App; 