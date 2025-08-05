import React,  { useState } from 'react';
import { createUser } from '../services/userService'; 

const UserForm = ({ onUserCreated }) => {
    const [name, setName] = useState('');
    const [age, setAge] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!name || !age) return;

        try {
            const newUser = await createUser({ name, age: parseInt(age) });
            console.log('User created:', newUser);
            
            if (!newUser?.id || !newUser?.name || newUser.error) {
                console.error('Invalid user response:', newUser);
                return;
            }
            
            onUserCreated(newUser);
            setName('');
            setAge('');
        } catch (error) {
            console.error('Error creating user:', error);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="user-form">
            <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}    
            />
            <input
                type="number"
                placeholder="Age"
                value={age}
                onChange={(e) => setAge(e.target.value)}    
            />
            <button type="submit">Add User</button>   
        </form>
    );
};

export default UserForm;