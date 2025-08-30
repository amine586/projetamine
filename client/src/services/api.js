import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:5000/api',
});

export const subscribeToNewsletter = async (email, preferences) => {
    return await api.post('/subscribe', { email, preferences });
};

export const sendNewsletter = async (subject, content) => {
    return await api.post('/send-newsletter', { subject, content });
};
