export const DEV_URL = 'http://localhost:5000';
export const PROD_URL = 'https://cinematica-mern.vercel.app';
export const API_URL =
  process.env.NODE_ENV === 'production' ? PROD_URL : DEV_URL;
