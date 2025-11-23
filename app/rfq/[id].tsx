import { StyleSheet, ScrollView, TouchableOpacity, Alert, TextInput, View } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useEffect, useState } from 'react';
import { useLocalSearchParams } from 'expo-router';
import { getRfq, getOffers, createOffer } from '@/services/api';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';

export default function RfqDetailsScreen() {
  const { id, role } = useLocalSearchParams();
  const [rfq, setRfq] = useState<any>(null);
  const [offers, setOffers] = useState<any[]>([]);
  const [supplierName, setSupplierName] = useState('');
  const [price, setPrice] = useState('');
  const [paymentTerms, setPaymentTerms] = useState('');
  const [details, setDetails] = useState('');
  const [submitFeedback, setSubmitFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];

  useEffect(() => {
    if (id) {
      fetchRfq();
      fetchOffers();
    }
  }, [id]);

  const fetchRfq = async () => {
    try {
      const res = await getRfq(id as string);
      setRfq(res.data);
    } catch (e) {
      console.error('Error fetching RFQ:', e);
      Alert.alert('Error', 'No se pudieron cargar los detalles de la RFQ.');
    }
  };

  const fetchOffers = async () => {
    try {
      const res = await getOffers(id as string);
      setOffers(res.data);
    } catch (e) {
      console.error(e);
    }
  };

  const handleSubmitOffer = async () => {
    if (!supplierName || !price) {
      Alert.alert('Error', 'Completa los campos obligatorios');
      return;
    }
    try {
      await createOffer({
        rfqId: id,
        supplierName,
        price: parseFloat(price),
        paymentTerms,
        details
      });
      setSubmitFeedback({ type: 'success', message: 'Oferta enviada correctamente' });
      fetchOffers();
      setSupplierName('');
      setPrice('');
      setPaymentTerms('');
      setDetails('');
    } catch (e) {
      console.error(e);
      setSubmitFeedback({ type: 'error', message: 'No se pudo enviar la oferta. Inténtalo de nuevo.' });
    }
  };

  if (!rfq) return <ThemedText>Cargando...</ThemedText>;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <ThemedText type="title">{rfq.title}</ThemedText>
        <ThemedText style={styles.sectionTitle}>Descripción</ThemedText>
        <ThemedText>{rfq.description}</ThemedText>
        <ThemedText style={styles.sectionTitle}>Especificaciones</ThemedText>
        <ThemedText>{rfq.specifications}</ThemedText>

        <View style={[styles.divider, { backgroundColor: theme.border }]} />

        {role === 'supplier' ? (
          <ThemedView
            style={[styles.offerSection, { borderColor: theme.border, shadowColor: theme.shadow }]}
            lightColor={theme.card}
          >
            <ThemedText type="subtitle">Enviar una oferta</ThemedText>
            {submitFeedback && (
              <ThemedText
                style={[
                  styles.feedback,
                  submitFeedback.type === 'success' ? styles.success : styles.error,
                ]}
              >
                {submitFeedback.message}
              </ThemedText>
            )}
            <TextInput 
                style={[styles.input, { borderColor: theme.border, backgroundColor: theme.card, color: theme.text }]} 
                placeholder="Nombre del proveedor" 
                value={supplierName} 
                onChangeText={setSupplierName} 
                placeholderTextColor={theme.muted}
            />
            <TextInput 
                style={[styles.input, { borderColor: theme.border, backgroundColor: theme.card, color: theme.text }]} 
                placeholder="Precio" 
                value={price} 
                onChangeText={setPrice} 
                keyboardType="numeric" 
                placeholderTextColor={theme.muted}
            />
            <TextInput 
                style={[styles.input, { borderColor: theme.border, backgroundColor: theme.card, color: theme.text }]} 
                placeholder="Condiciones de pago" 
                value={paymentTerms} 
                onChangeText={setPaymentTerms} 
                placeholderTextColor={theme.muted}
            />
            <TextInput 
                style={[
                  styles.input,
                  styles.textArea,
                  { borderColor: theme.border, backgroundColor: theme.card, color: theme.text },
                ]} 
                placeholder="Detalles adicionales" 
                value={details} 
                onChangeText={setDetails} 
                multiline 
                placeholderTextColor={theme.muted}
            />
            <TouchableOpacity
              style={[styles.button, { backgroundColor: theme.tint, shadowColor: theme.shadow }]}
              onPress={handleSubmitOffer}
            >
              <ThemedText style={styles.buttonText}>Enviar oferta</ThemedText>
            </TouchableOpacity>
          </ThemedView>
        ) : (
          <ThemedView lightColor="transparent">
            <ThemedText type="subtitle">Ofertas recibidas ({offers.length})</ThemedText>
            {offers.map((offer) => (
              <ThemedView
                key={offer.id || offer._id}
                style={[styles.offerCard, { borderColor: theme.border, shadowColor: theme.shadow }]}
                lightColor={theme.card}
              >
                <ThemedText type="defaultSemiBold">{offer.supplierName}</ThemedText>
                <ThemedText>Precio: ${offer.price}</ThemedText>
                <ThemedText>Condiciones: {offer.paymentTerms}</ThemedText>
                <ThemedText>Detalles: {offer.details}</ThemedText>
              </ThemedView>
            ))}
          </ThemedView>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  scrollContent: {
    paddingBottom: 32,
  },
  sectionTitle: {
    marginTop: 16,
    marginBottom: 4,
    fontWeight: 'bold',
    fontSize: 18,
  },
  divider: {
    height: 1,
    marginVertical: 20,
  },
  offerSection: {
    marginTop: 10,
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 3,
  },
  feedback: {
    marginTop: 10,
    marginBottom: 12,
    padding: 10,
    borderRadius: 6,
    textAlign: 'center',
    fontWeight: '600',
  },
  success: {
    backgroundColor: '#e6f7ef',
    color: '#117a38',
  },
  error: {
    backgroundColor: '#fdecea',
    color: '#b12a18',
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  button: {
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 4,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.12,
    shadowRadius: 18,
    elevation: 3,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  offerCard: {
    padding: 12,
    borderRadius: 8,
    marginTop: 8,
    borderWidth: 1,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.06,
    shadowRadius: 18,
    elevation: 2,
  }
});

