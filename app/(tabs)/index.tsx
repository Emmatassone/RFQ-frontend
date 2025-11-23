import { StyleSheet, FlatList, TouchableOpacity, RefreshControl } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useEffect, useState } from 'react';
import { getOffers, getRfqs } from '@/services/api';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';

export default function CompanyScreen() {
  const [rfqs, setRfqs] = useState<any[]>([]);
  const [offerCounts, setOfferCounts] = useState<Record<string, number>>({});
  const [refreshing, setRefreshing] = useState(false);
  const router = useRouter();
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];

  const fetchRfqs = async () => {
    try {
      const response = await getRfqs();
      const rfqList = response.data ?? [];
      setRfqs(rfqList);
      await populateOfferCounts(rfqList);
    } catch (error) {
      console.error(error);
    }
  };

  const populateOfferCounts = async (rfqList: any[]) => {
    const entries = await Promise.all(
      rfqList.map(async (rfq) => {
        const rfqId = rfq.id || rfq._id;
        if (!rfqId) return null;
        try {
          const offersResponse = await getOffers(rfqId);
          return [rfqId, offersResponse.data.length] as [string, number];
        } catch (error) {
          console.error(`Error fetching offers for RFQ ${rfqId}`, error);
          return [rfqId, 0] as [string, number];
        }
      })
    );

    const counts: Record<string, number> = {};
    entries.forEach((entry) => {
      if (!entry) return;
      const [rfqId, count] = entry;
      counts[rfqId] = count;
    });
    setOfferCounts(counts);
  };

  const getStatusLabel = (status?: string) => {
    if (!status) return 'Sin estado';
    const dictionary: Record<string, string> = {
      OPEN: 'Abierto',
    };
    return dictionary[status] ?? status;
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
        <ThemedText type="title">Panel de la Empresa</ThemedText>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: theme.tint, shadowColor: theme.shadow }]}
          onPress={() => router.push('/create-rfq')}
        >
          <ThemedText style={styles.buttonText}>+ Nueva RFQ</ThemedText>
        </TouchableOpacity>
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
        renderItem={({ item }) => {
          const rfqId = item.id || item._id;
          return (
            <TouchableOpacity onPress={() => router.push(`/rfq/${rfqId}`)}>
              <ThemedView
                style={[styles.card, { borderColor: theme.border, shadowColor: theme.shadow }]}
                lightColor={theme.card}
              >
                <ThemedText type="subtitle">{item.title}</ThemedText>
                <ThemedText numberOfLines={2}>{item.description}</ThemedText>
                <ThemedText type="defaultSemiBold" style={styles.status}>
                  Estado: {getStatusLabel(item.status)}
                </ThemedText>
                <ThemedText style={[styles.offerCount, { color: theme.tint }]}>
                  Ofertas: {offerCounts[rfqId] ?? 0}
                </ThemedText>
              </ThemedView>
            </TouchableOpacity>
          );
        }}
        ListEmptyComponent={
          <ThemedText style={styles.emptyText} lightColor={theme.muted}>
            No hay RFQs disponibles. ¡Crea una!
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  button: {
    padding: 10,
    borderRadius: 8,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 2,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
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
  status: {
    marginTop: 8,
  },
  offerCount: {
    marginTop: 4,
    fontWeight: '600',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 20,
  },
  emptyContainer: {
    flexGrow: 1,
    justifyContent: 'center',
  },
});
