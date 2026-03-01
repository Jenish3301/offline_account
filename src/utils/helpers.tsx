export const calculateInvoiceTotal = (
  selectedItems: any[],
  itemsList: any[],
) => {
  if (!selectedItems?.length) return 0;

  return selectedItems.reduce(
    (total: number, selected: { itemId: any; quantity: any }) => {
      const item = itemsList.find((i: { id: any }) => i.id === selected.itemId);
      if (!item) return total;

      return total + Number(item.rate) * Number(selected.quantity);
    },
    0,
  );
};

export const formatCurrency = (amount: any) => {
  if (!amount) return '₹ 0';

  return `₹ ${Number(amount).toFixed(2)}`;
};

export const formatDate = (date: string | number | Date) => {
  const d = new Date(date);
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();

  return `${day}/${month}/${year}`;
};

export const generateInvoiceNumber = (invoices: string | any[]) => {
  const nextNumber = invoices.length + 1;
  return `INV-${String(nextNumber).padStart(4, '0')}`;
};

export const isEmpty = (value: {
  trim: () => { (): any; new (): any; length: number };
}) => {
  return !value || value.trim().length === 0;
};

export const filterList = (list: any[], searchText: string, keys = []) => {
  if (!searchText) return list;

  const lower = searchText.toLowerCase();

  return list.filter((item: { [x: string]: { toString: () => string } }) =>
    keys.some(key => item[key]?.toString().toLowerCase().includes(lower)),
  );
};

export const removeById = (list: any[], id: any) => {
  return list.filter((item: { id: any }) => item.id !== id);
};
