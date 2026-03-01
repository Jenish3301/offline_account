import React, { useContext, useMemo, useState } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  Alert,
  RefreshControl,
} from 'react-native';
import { AppContext } from '../../context/AppContext';
import InvoiceCard from '../../components/InvoiceCard';
import EmptyState from '../../components/EmptyState';
import AppButton from '../../components/AppButton';
import AppInput from '../../components/AppInput';
import LoadingOverlay from '../../components/LoadingOverlay';
import { filterList } from '../../utils/helpers';

export default function InvoiceListScreen({ navigation }: any) {
  const context = useContext(AppContext);
  const { invoices, customers, deleteInvoice, loading } = context || {
    invoices: [],
    customers: [],
    deleteInvoice: () => {},
    loading: false,
  };

  const [search, setSearch] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const filteredInvoices = useMemo(() => {
    return filterList(invoices, search, ['invoiceNumber']);
  }, [invoices, search]);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 500);
  };

  const handleDelete = (invoice: { invoiceNumber: any; id: any }) => {
    Alert.alert(
      'Delete Invoice',
      `Are you sure you want to Delete ${invoice.invoiceNumber}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => deleteInvoice(invoice.id),
        },
      ],
    );
  };

  const renderItem = ({ item }: any) => {
    const customerName =
      customers.find((c: { id: any }) => c.id === item.customerId)?.name ||
      'Unknown';

    return (
      <InvoiceCard
        item={item}
        customerName={customerName}
        onPress={() => navigation.navigate('CreateInvoice', { invoice: item })}
        onLongPress={() => handleDelete(item)}
      />
    );
  };

  if (loading) return <LoadingOverlay />;

  return (
    <View style={styles.container}>
      <AppInput
        placeholder="Search invoice..."
        value={search}
        onChangeText={setSearch}
      />
      <AppButton
        title="Create Invoice"
        style={{ marginBottom: 15 }}
        onPress={() => navigation.navigate('CreateInvoice')}
      />
      <FlatList
        data={filteredInvoices}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        ListEmptyComponent={<EmptyState message="No Invoices Found" />}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#F8F9FB',
  },
});
