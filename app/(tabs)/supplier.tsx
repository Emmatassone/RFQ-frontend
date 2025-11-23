import { StyleSheet, FlatList, TouchableOpacity, RefreshControl } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useEffect, useState } from 'react';
import { getRfqs } from '@/services/api';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';

export default function SupplierScreen() {
  const [rfqs, setRfqs] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const router = useRouter();
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];

  const fetchRfqs = async () => {
    try {
      const response = await getRfqs();
      console.log('Fetched RFQs:', response.data);
      setRfqs(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchRfqs();
    setRefreshing(false);
  }

  useEffect(() => {
    fetchRfqs();
  }, []);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <ThemedView style={styles.header} lightColor="transparent">
        <ThemedText type="title">Mercado de Proveedores</ThemedText>
      </ThemedView>

      <FlatList
        data={rfqs}
        keyExtractor={(item: any) => item.id || item._id}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={theme.tint}
            colors={[theme.tint]}
            progressBackgroundColor={theme.card}
          />
        }
        contentContainerStyle={rfqs.length === 0 ? styles.emptyContainer : undefined}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => router.push(`/rfq/${item.id || item._id}?role=supplier`)}>
            <ThemedView
              style={[styles.card, { borderColor: theme.border, shadowColor: theme.shadow }]}
              lightColor={theme.card}
            >
              <ThemedText type="subtitle">{item.title}</ThemedText>
              <ThemedText numberOfLines={2}>{item.description}</ThemedText>
              <ThemedText style={[styles.tag, { color: theme.tint }]}>Recibiendo ofertas</ThemedText>
            </ThemedView>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <ThemedText style={styles.emptyText} lightColor={theme.muted}>
            No se encontraron RFQs abiertas.
          </ThemedText>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  header: {
    marginBottom: 16,
  },
  card: {
    padding: 16,
    marginBottom: 12,
    borderRadius: 8,
    borderWidth: 1,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 3,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 20,
  },
  tag: {
    marginTop: 8,
    fontWeight: '600',
  },
  emptyContainer: {
    flexGrow: 1,
    justifyContent: 'center',
  },
});

