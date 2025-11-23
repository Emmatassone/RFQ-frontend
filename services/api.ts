import axios from 'axios';
import { Platform } from 'react-native';

// Use 10.0.2.2 for Android Emulator, localhost for iOS/Web. 
// If running on physical device, replace with your machine's local IP.
const API_URL = Platform.OS === 'android' ? 'http://10.0.2.2:3000' : 'http://localhost:3000';

const api = axios.create({
  baseURL: API_URL,
});

export const getRfqs = () => api.get('/rfq');
export const createRfq = (data: any) => api.post('/rfq', data);
export const getRfq = (id: string) => api.get(`/rfq/${id}`);
export const getOffers = (rfqId: string) => api.get(`/offer/rfq/${rfqId}`);
export const createOffer = (data: any) => api.post('/offer', data);

export default api;

