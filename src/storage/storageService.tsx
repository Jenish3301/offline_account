import { createMMKV } from 'react-native-mmkv';

export const storage = createMMKV();

export const STORAGE_KEYS = {
  CUSTOMERS: 'CUSTOMERS',
  ITEMS: 'ITEMS',
  INVOICES: 'INVOICES',
};

export const setData = (key: string, value: any[]) => {
  try {
    storage.set(key, JSON.stringify(value));
    return true;
  } catch (error) {
    return false;
  }
};

export const getData = (key: string) => {
  try {
    const value = storage.getString(key);

    if (!value) return [];

    return JSON.parse(value);
  } catch (error) {
    return [];
  }
};

export const removeData = (key: any) => {
  try {
    storage.remove(key);
    return true;
  } catch (error) {
    return false;
  }
};

export const clearAllStorage = () => {
  try {
    storage.clearAll();
    return true;
  } catch (error) {
    return false;
  }
};

export const appendData = (key: any, newItem: any) => {
  const existingData = getData(key);
  const updatedData = [...existingData, newItem];
  setData(key, updatedData);
  return updatedData;
};

export const updateDataById = (key: any, id: any, updatedPayload: any) => {
  const existingData = getData(key);

  const updatedData = existingData.map((item: { id: any }) =>
    item.id === id ? { ...item, ...updatedPayload } : item,
  );

  setData(key, updatedData);
  return updatedData;
};

export const deleteDataById = (key: any, id: any) => {
  const existingData = getData(key);

  const updatedData = existingData.filter(
    (item: { id: any }) => item.id !== id,
  );

  setData(key, updatedData);
  return updatedData;
};
