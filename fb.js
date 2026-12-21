// اتصال Firebase — مشترك بين صفحة الزبون ولوحة الطلبات
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
import { getFirestore } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';
import { CONFIG } from './config.js?v=3';

export const configured = !String(CONFIG.firebase.apiKey).startsWith('PASTE');
export const app = configured ? initializeApp(CONFIG.firebase) : null;
export const db = configured ? getFirestore(app) : null;
export { CONFIG };
export * from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';

export const money = n => (Math.round(n * 1000) / 1000).toString() + ' د.ل';
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const $ = s => document.querySelector(s);
