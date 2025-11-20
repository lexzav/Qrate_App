import React, { useState } from 'react';
import { SafeAreaView, View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';

const emotions = [
  { key: 'very_happy', label: 'Very Happy' },
  { key: 'happy', label: 'Happy' },
  { key: 'neutral', label: 'Neutral' },
  { key: 'sad', label: 'Sad' },
  { key: 'angry', label: 'Angry' },
];

export default function App() {
  const [selected, setSelected] = useState(null);

  const handlePress = (emotion) => {
    setSelected(emotion.key);
    Alert.alert('You selected', emotion.label);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.question}>How are you feeling today?</Text>
      <View style={styles.buttonsContainer}>
        {emotions.map((e) => (
          <TouchableOpacity
            key={e.key}
            style={[styles.button, selected === e.key && styles.buttonSelected]}
            onPress={() => handlePress(e)}
            activeOpacity={0.8}
          >
            <Text style={[styles.buttonText, selected === e.key && styles.buttonTextSelected]}>{e.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  question: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 20,
    textAlign: 'center',
  },
  buttonsContainer: {
    width: '100%',
    maxWidth: 420,
  },
  button: {
    backgroundColor: '#f0f0f0',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 10,
    marginVertical: 6,
    alignItems: 'center',
  },
  buttonSelected: {
    backgroundColor: '#007AFF',
  },
  buttonText: {
    color: '#111',
    fontSize: 16,
    fontWeight: '500',
  },
  buttonTextSelected: {
    color: '#fff',
  },
});
