import axios from 'axios';
import router from '../../../routers/router.js';

//const API_URL = 'https://app-250706133042.azurewebsites.net/api';
export async function login(username, password) {
    const response = await axios.post(`${API_URL}/login`, {
        username,
        password
    })
    return response.data
}