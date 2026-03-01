import React, { useContext, useCallback, useMemo, useState } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  Alert,
  RefreshControl,
} from 'react-native';
import { AppContext } from '../../context/AppContext';
import ItemCard from '../../components/ItemCard';
import EmptyState from '../../components/EmptyState';
import AppInput from '../../components/AppInput';
import AppButton from '../../components/AppButton';
import LoadingOverlay from '../../components/LoadingOverlay';

import { filterList } from '../../utils/helpers';

export default function ItemListScreen({ navigation }: any) {
  const context = useContext(AppContext);
  const { items, deleteItem, loading } = context || {
    items: [],
    deleteItem: () => {},
    loading: false,
  };
  const [search, setSearch] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const filteredItems = useMemo(() => {
    return filterList(items, search, ['name']);
  }, [items, search]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 500);
  }, []);

  const handleDelete = useCallback(
    (item: { name: any; id: any }) => {
      Alert.alert(
        'Delete Item',
        `Are you sure you want to Delete ${item.name}?`,
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Delete',
            style: 'destructive',
            onPress: () => deleteItem(item.id),
          },
        ],
      );
    },
    [deleteItem],
  );

  const renderItem = useCallback(
    ({ item }: any) => (
      <ItemCard
        item={item}
        onPress={() => navigation.navigate('CreateItem', { item })}
        onLongPress={() => handleDelete(item)}
      />
    ),
    [navigation, handleDelete],
  );

  if (loading) {
    return <LoadingOverlay />;
  }

  return (
    <View style={styles.container}>
      <AppInput
        placeholder="Search items..."
        value={search}
        onChangeText={setSearch}
      />
      <AppButton
        title="Add Item"
        style={{ marginBottom: 15 }}
        onPress={() => navigation.navigate('CreateItem')}
      />
      <FlatList
        data={filteredItems}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        ListEmptyComponent={<EmptyState message="No Items Found" />}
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
