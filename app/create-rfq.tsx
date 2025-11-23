import { StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { useState } from 'react';
import { createRfq } from '@/services/api';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';

export default function CreateRfqScreen() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [specifications, setSpecifications] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const router = useRouter();
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];

  const handleSubmit = async () => {
    if (!title || !description) {
      setFeedback({ type: 'error', message: 'Completa el título y la descripción' });
      return;
    }
    try {
      await createRfq({ title, description, specifications });
      setFeedback({ type: 'success', message: 'RFQ enviada correctamente' });
      router.back();
    } catch (error) {
      console.error(error);
      setFeedback({ type: 'error', message: 'No se pudo enviar la RFQ. Inténtalo de nuevo.' });
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <ThemedText type="title" style={styles.title}>Crear nueva RFQ</ThemedText>
      
      <ThemedText style={styles.label}>Título</ThemedText>
      <TextInput 
        style={[styles.input, { borderColor: theme.border, backgroundColor: theme.card, color: theme.text }]} 
        value={title} 
        onChangeText={setTitle} 
        placeholder="Ej. 100 bandejas" 
        placeholderTextColor={theme.muted}
      />

      <ThemedText style={styles.label}>Descripción</ThemedText>
      <TextInput 
        style={[styles.input, styles.textArea, { borderColor: theme.border, backgroundColor: theme.card, color: theme.text }]} 
        value={description} 
        onChangeText={setDescription} 
        multiline 
        placeholder="Descripción detallada..." 
        placeholderTextColor={theme.muted}
      />

      <ThemedText style={styles.label}>Especificaciones</ThemedText>
      <TextInput 
        style={[styles.input, styles.textArea, { borderColor: theme.border, backgroundColor: theme.card, color: theme.text }]} 
        value={specifications} 
        onChangeText={setSpecifications} 
        multiline 
        placeholder="Especificaciones técnicas..." 
        placeholderTextColor={theme.muted}
      />

      {feedback && (
        <ThemedText
          style={[
            styles.feedback,
            feedback.type === 'success' ? styles.success : styles.error,
          ]}
        >
          {feedback.message}
        </ThemedText>
      )}

      <TouchableOpacity
        style={[styles.button, { backgroundColor: theme.tint, shadowColor: theme.shadow }]}
        onPress={handleSubmit}
      >
        <ThemedText style={styles.buttonText}>Enviar RFQ</ThemedText>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    marginBottom: 20,
  },
  label: {
    marginBottom: 8,
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  button: {
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.12,
    shadowRadius: 18,
    elevation: 3,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  feedback: {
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
  }
});

