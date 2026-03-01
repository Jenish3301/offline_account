import React, { useContext, useMemo, useState } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  Alert,
  RefreshControl,
} from 'react-native';
import { AppContext } from '../../context/AppContext';
import CustomerCard from '../../components/CustomerCard';
import EmptyState from '../../components/EmptyState';
import AppInput from '../../components/AppInput';
import AppButton from '../../components/AppButton';
import LoadingOverlay from '../../components/LoadingOverlay';
import { filterList } from '../../utils/helpers';

export default function CustomerListScreen({ navigation }: any) {
  const context = useContext(AppContext);
  const { customers, deleteCustomer, loading } = context || {
    customers: [],
    deleteCustomer: () => {},
    loading: false,
  };
  const [search, setSearch] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const filteredCustomers = useMemo(() => {
    return filterList(customers, search, ['name', 'email', 'phone']);
  }, [customers, search]);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 500);
  };

  const handleDelete = (customer: any) => {
    Alert.alert(
      'Delete Customer',
      `Are you sure you want to delete ${customer.name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            deleteCustomer(customer.id);
          },
        },
      ],
    );
  };

  const renderItem = ({ item }: any) => (
    <CustomerCard
      item={item}
      onPress={() =>
        navigation.navigate('CreateCustomer', {
          customer: item,
        })
      }
      onLongPress={() => handleDelete(item)}
    />
  );

  if (loading) {
    return <LoadingOverlay />;
  }

  return (
    <View style={styles.container}>
      <AppInput
        placeholder="Search customers..."
        value={search}
        onChangeText={setSearch}
      />

      <AppButton
        title="Add Customer"
        style={{ marginBottom: 15 }}
        onPress={() => navigation.navigate('CreateCustomer')}
      />

      <FlatList
        data={filteredCustomers}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        ListEmptyComponent={<EmptyState message="No Customers Found" />}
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
