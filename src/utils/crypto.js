import CryptoJS from 'crypto-js';

// DEMO educativa (no producción): misma clave para cifrar/descifrar
const SECRET_KEY = 'clave-super-secreta-123';

export const encryptPassword = (plain) => {
  if (!plain) return '';
  return CryptoJS.AES.encrypt(plain, SECRET_KEY).toString();
};

export const decryptPassword = (cipher) => {
  if (!cipher) return '';
  const bytes = CryptoJS.AES.decrypt(cipher, SECRET_KEY);
  return bytes.toString(CryptoJS.enc.Utf8);
};
