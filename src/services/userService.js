import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL; 

export const getUsers = async () => {
    try {
        const res = await axios.get(`${API_URL}/users`);
        console.log('getUsers response:', res.data);
        
        if (res.data && res.data.error) {
            console.error('API returned error:', res.data.error);
            throw new Error(res.data.error);
        }
        
        return res.data;
    } catch (error) {
        console.error('Error in getUsers:', error);
        throw error;
    }
}; 

export const createUser = async (user) => {
    try {
        console.log('Creating user:', user);
        const res = await axios.post(`${API_URL}/users`, user);
        console.log('createUser response:', res.data);
        
        if (res.data && res.data.error) {
            console.error('API returned error:', res.data.error);
            throw new Error(res.data.error);
        }
        
        // Validate the response has required fields
        if (!res.data || !res.data.id || !res.data.name) {
            console.error('Invalid user response - missing required fields:', res.data);
            throw new Error('Invalid response from server');
        }
        
        return res.data;
    } catch (error) {
        console.error('Error in createUser:', error);
        throw error;
    }
};

export const deleteUser = async (id) => {
    try {
        console.log('Deleting user ID:', id);
        const res = await axios.delete(`${API_URL}/users/${id}`);
        console.log('deleteUser response:', res.data);
        
        if (res.data && res.data.error) {
            console.error('API returned error:', res.data.error);
            throw new Error(res.data.error);
        }
        
        return res.data;
    } catch (error) {
        console.error('Error in deleteUser:', error);
        throw error;
    }
};