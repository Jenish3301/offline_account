import React, { useContext, useState, useEffect, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Dropdown, MultiSelect } from 'react-native-element-dropdown';
import { AppContext } from '../../context/AppContext';
import AppButton from '../../components/AppButton';
import AppInput from '../../components/AppInput';
import {
  calculateInvoiceTotal,
  generateInvoiceNumber,
  formatCurrency,
} from '../../utils/helpers';

export default function CreateInvoiceScreen({ route, navigation }: any) {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('AppContext is not available');
  }

  const { customers, items, invoices, addInvoice, updateInvoice } = context;
  const editInvoice = route.params?.invoice;

  const [selectedCustomer, setSelectedCustomer] = useState<any>(null);
  const [selectedItems, setSelectedItems] = useState<any[]>([]);
  const [invoiceDate, setInvoiceDate] = useState(new Date());
  const [totalAmount, setTotalAmount] = useState(0);
  const [errors, setErrors] = useState({
    customer: '',
    items: '',
    quantities: {} as Record<string, string>,
  });
  useEffect(() => {
    if (editInvoice) {
      setSelectedCustomer(editInvoice.customerId);
      setSelectedItems(editInvoice.items);
      setInvoiceDate(editInvoice.invoiceDate);
    }
  }, [editInvoice]);

  useEffect(() => {
    const total = calculateInvoiceTotal(selectedItems, items);
    setTotalAmount(total);
  }, [selectedItems, items]);

  const customerData = useMemo(
    () =>
      customers.map((c: any) => ({
        label: c.name,
        value: c.id,
      })),
    [customers],
  );

  const itemData = useMemo(
    () =>
      items.map((i: any) => ({
        label: `${i.name} - ₹${i.rate}`,
        value: i.id,
      })),
    [items],
  );

  const handleItemSelect = (values: any[]) => {
    const formatted = values.map(val => {
      const existing = selectedItems.find(i => i.itemId === val);
      return existing || { itemId: val, quantity: 1 };
    });

    setSelectedItems(formatted);

    setErrors(prev => ({
      ...prev,
      items: formatted.length === 0 ? 'Select at least one item' : '',
    }));
  };

  const updateQuantity = (itemId: string, quantity: string) => {
    const numericQty = Number(quantity);

    setSelectedItems(prev =>
      prev.map(i => (i.itemId === itemId ? { ...i, quantity } : i)),
    );

    setErrors(prev => ({
      ...prev,
      quantities: {
        ...prev.quantities,
        [itemId]:
          !quantity || isNaN(numericQty) || numericQty <= 0
            ? 'Enter valid quantity'
            : '',
      },
    }));
  };

  const handleSave = () => {
    let newErrors = {
      customer: '',
      items: '',
      quantities: {} as Record<string, string>,
    };
    if (!selectedCustomer) {
      newErrors.customer = 'Please select a customer';
    }
    if (!selectedItems.length) {
      newErrors.items = 'Select at least one item';
    }
    selectedItems.forEach(item => {
      const qty = Number(item.quantity);
      if (!item.quantity || isNaN(qty) || qty <= 0) {
        newErrors.quantities[item.itemId] = 'Enter valid quantity';
      }
    });
    if (
      newErrors.customer ||
      newErrors.items ||
      Object.keys(newErrors.quantities).length > 0
    ) {
      setErrors(newErrors);
      return;
    }
    setErrors({
      customer: '',
      items: '',
      quantities: {},
    });
    const payload = {
      invoiceNumber:
        editInvoice?.invoiceNumber || generateInvoiceNumber(invoices),
      customerId: selectedCustomer,
      items: selectedItems.map(i => ({
        ...i,
        quantity: Number(i.quantity),
      })),
      totalAmount,
      invoiceDate: new Date(invoiceDate).toISOString(),
    };
    if (editInvoice) {
      updateInvoice(editInvoice.id, payload);
    } else {
      addInvoice(payload);
    }
    navigation.goBack();
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding">
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <Text style={styles.label}>Customer</Text>
        <Dropdown
          style={styles.dropdown}
          data={customerData}
          labelField="label"
          valueField="value"
          placeholder="Select Customer"
          dropdownPosition="bottom"
          value={selectedCustomer}
          onChange={item => {
            setSelectedCustomer(item.value);
            setErrors(prev => ({ ...prev, customer: '' }));
          }}
          renderItem={item => {
            const isSelected = item.value === selectedCustomer;
            return (
              <View style={styles.itemContainer}>
                <Text style={styles.itemText}>{item.label}</Text>
                {isSelected && <Icon name="check" size={15} color="#000" />}
              </View>
            );
          }}
        />
        {errors.customer ? (
          <Text style={styles.error}>{errors.customer}</Text>
        ) : null}
        <Text style={[styles.label, { marginTop: 20 }]}>Items</Text>
        <MultiSelect
          style={styles.dropdown}
          data={itemData}
          labelField="label"
          valueField="value"
          placeholder="Select Items"
          value={selectedItems.map(i => i.itemId)}
          onChange={handleItemSelect}
          renderItem={item => {
            const isSelected = selectedItems.some(i => i.itemId === item.value);
            return (
              <View style={styles.itemContainer}>
                <Text style={styles.itemText}>{item.label}</Text>
                {isSelected && <Icon name="check" size={15} color="#000" />}
              </View>
            );
          }}
        />
        {errors.items ? <Text style={styles.error}>{errors.items}</Text> : null}
        {selectedItems.length > 0 && (
          <View style={{ marginTop: 15 }}>
            <Text style={styles.subHeading}>Selected Items</Text>
            {selectedItems.map((sel: any) => {
              const item = items.find((i: { id: any }) => i.id === sel.itemId);
              return (
                <View key={sel.itemId} style={styles.itemCard}>
                  <Text style={styles.itemName}>
                    {item?.name} - ₹{item?.rate}
                  </Text>
                  <AppInput
                    placeholder="Qty"
                    keyboardType="numeric"
                    value={String(sel.quantity)}
                    onChangeText={(val: string) =>
                      updateQuantity(sel.itemId, val)
                    }
                    style={{ width: 80 }}
                    error={errors.quantities[sel.itemId]}
                  />
                </View>
              );
            })}
          </View>
        )}
        <Text style={styles.total}>Total: {formatCurrency(totalAmount)}</Text>
        <View style={{ paddingBottom: 30 }}>
          <AppButton
            title={editInvoice ? 'Update Invoice' : 'Save Invoice'}
            onPress={handleSave}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 12,
    backgroundColor: '#F8F9FB',
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 8,
  },
  dropdown: {
    height: 50,
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    backgroundColor: '#fff',
  },
  subHeading: {
    fontWeight: 'bold',
    marginBottom: 10,
  },
  itemCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#fff',
    borderRadius: 10,
    marginBottom: 8,
    elevation: 2,
  },
  itemName: {
    fontWeight: '500',
  },
  total: {
    fontSize: 18,
    fontWeight: 'bold',
    marginVertical: 20,
  },
  error: {
    color: '#D32F2F',
    fontSize: 12,
    marginTop: 5,
  },
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 10,
  },
  itemText: {
    fontSize: 14,
  },
});
