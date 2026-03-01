import React, { createContext, useEffect, useState } from 'react';
import { getData, setData } from '../storage/storageService';
import { v4 as uuid } from 'uuid';

export const AppContext = createContext<{
  customers: any[];
  items: any[];
  invoices: any[];
  addCustomer: (data: any) => void;
  updateCustomer: (id: any, data: any) => void;
  deleteCustomer: (id: any) => void;
  addItem: (data: any) => void;
  updateItem: (id: any, data: any) => void;
  deleteItem: (id: any) => void;
  addInvoice: (data: any) => void;
  updateInvoice: (id: any, data: any) => void;
  deleteInvoice: (id: any) => void;
  loading: boolean;
} | null>(null);

export const AppProvider = ({ children }: { children: React.ReactNode }) => {
  const [customers, setCustomers] = useState<any[]>([]);
  const [items, setItems] = useState<any[]>([]);
  const [invoices, setInvoices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    const storedCustomers = await getData('customers');
    const storedItems = await getData('items');
    const storedInvoices = await getData('invoices');

    setCustomers(storedCustomers);
    setItems(storedItems);
    setInvoices(storedInvoices);
    setLoading(false);
  };

  const addCustomer = (data: any) => {
    const newCustomer = { id: uuid(), ...data };
    const updated = [...customers, newCustomer];
    setCustomers(updated);
    setData('customers', updated);
  };

  const updateCustomer = (id: any, data: any) => {
    const updated = customers.map(customer =>
      customer.id === id ? { ...customer, ...data } : customer,
    );
    setCustomers(updated);
    setData('customers', updated);
  };

  const deleteCustomer = (id: any) => {
    const updated = customers.filter(c => c.id !== id);
    setCustomers(updated);
    setData('customers', updated);
  };

  const addItem = (data: any) => {
    const newItem = { id: uuid(), ...data };
    const updated = [...items, newItem];
    setItems(updated);
    setData('items', updated);
  };

  const updateItem = (id: any, data: any) => {
    const updated = items.map(item =>
      item.id === id ? { ...item, ...data } : item,
    );
    setItems(updated);
    setData('items', updated);
  };

  const deleteItem = (id: any) => {
    const updated = items.filter(item => item.id !== id);
    setItems(updated);
    setData('items', updated);
  };

  const addInvoice = (data: any) => {
    const newInvoice = { id: uuid(), ...data };
    const updated = [...invoices, newInvoice];
    setInvoices(updated);
    setData('invoices', updated);
  };

  const deleteInvoice = (id: any) => {
    const updated = invoices.filter(inv => inv.id !== id);
    setInvoices(updated);
    setData('invoices', updated);
  };

  const updateInvoice = (id: any, data: any) => {
    const updated = invoices.map(inv =>
      inv.id === id ? { ...inv, ...data } : inv,
    );
    setInvoices(updated);
    setData('invoices', updated);
  };

  return (
    <AppContext.Provider
      value={{
        customers,
        items,
        invoices,
        addCustomer,
        updateCustomer,
        deleteCustomer,
        addItem,
        updateItem,
        deleteItem,
        addInvoice,
        updateInvoice,
        deleteInvoice,
        loading,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
