import AES from 'crypto-js/aes';
import Utf8 from 'crypto-js/enc-utf8';
import { LoginUserData } from '../schemes';

const secretKey = import.meta.env.VITE_SECRET_KEY;

export const encryptData = (data: LoginUserData): string => {
    return AES.encrypt(JSON.stringify(data), secretKey).toString();
};

export const decryptData = (encrypted: string): LoginUserData => {
    return JSON.parse(AES.decrypt(encrypted, secretKey).toString(Utf8));
};
