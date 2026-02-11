import { Link } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  Keyboard,
  Platform,
  StyleSheet,
  TextInput,
  TouchableOpacity
} from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function ModalScreen() {
  const [userName, setUserName] = useState<string>('');
  const [greeting, setGreeting] = useState<string>('Hello World! Welcome!');

  // Function to handle button press for toast/snackbar
  const handleShowToast = () => {
    if (Platform.OS === 'android' || Platform.OS === 'ios') {
      Alert.alert(
        'Toast Message',
        'Button clicked! This is your toast/snackbar message! 🎉',
        [{ text: 'OK' }]
      );
    } else {
      // For web
      alert('Button clicked! This is your toast/snackbar message! 🎉');
    }
  };

  // Function to update greeting with user's name
  const updateGreeting = () => {
    if (userName.trim()) {
      setGreeting(`Hello, ${userName.trim()}! Welcome to our app! 👋`);
    } else {
      setGreeting('Hello World! Please enter your name.');
    }
    Keyboard.dismiss(); // Hide keyboard
  };

  // Function to handle submit when user presses enter/return
  const handleSubmit = () => {
    updateGreeting();
  };

  return (
    <ThemedView style={styles.container}>
      {/* Header */}
      <ThemedText type="title" style={styles.header}>
        Welcome to React Native App
      </ThemedText>

      {/* Greeting Message Display */}
      <ThemedView style={styles.greetingContainer}>
        <ThemedText type="default" style={styles.greetingText}>
          {greeting}
        </ThemedText>
      </ThemedView>

      {/* User Input Section */}
      <ThemedView style={styles.inputSection}>
        <ThemedText type="subtitle" style={styles.label}>
          Enter Your Name:
        </ThemedText>
        
        <TextInput
          style={styles.input}
          placeholder="Type your name here..."
          placeholderTextColor="#888"
          value={userName}
          onChangeText={setUserName}
          onSubmitEditing={handleSubmit}
          returnKeyType="done"
          autoCapitalize="words"
        />
        
        <TouchableOpacity 
          style={styles.updateButton}
          onPress={updateGreeting}
        >
          <ThemedText type="default" style={styles.updateButtonText}>
            Update Greeting
          </ThemedText>
        </TouchableOpacity>
      </ThemedView>

      {/* Toast Button */}
      <TouchableOpacity 
        style={styles.toastButton}
        onPress={handleShowToast}
        activeOpacity={0.8}
      >
        <ThemedText type="default" style={styles.toastButtonText}>
          Show Toast/Snackbar
        </ThemedText>
      </TouchableOpacity>

      {/* Instructions */}
      <ThemedView style={styles.instructionsContainer}>
        <ThemedText type="subtitle" style={styles.instructionsTitle}>
          How to use:
        </ThemedText>
        <ThemedText type="default" style={styles.instruction}>
          1. Type your name in the input field
        </ThemedText>
        <ThemedText type="default" style={styles.instruction}>
          2. Click "Update Greeting" to see personalized message
        </ThemedText>
        <ThemedText type="default" style={styles.instruction}>
          3. Click "Show Toast/Snackbar" for notification
        </ThemedText>
        <ThemedText type="default" style={styles.instruction}>
          4. Press Enter/Return key to submit name
        </ThemedText>
      </ThemedView>

      {/* Link to go back - Keeping original functionality */}
      <Link href="/" style={styles.link} dismissTo>
        <ThemedText type="link">Go to home screen</ThemedText>
      </Link>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
    color: '#2196F3',
  },
  greetingContainer: {
    backgroundColor: 'rgba(33, 150, 243, 0.1)',
    padding: 20,
    borderRadius: 15,
    marginBottom: 25,
    width: '100%',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2196F3',
  },
  greetingText: {
    fontSize: 18,
    textAlign: 'center',
    fontWeight: '600',
    color: '#1976D2',
  },
  inputSection: {
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  label: {
    marginBottom: 10,
    fontWeight: '600',
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    marginBottom: 15,
    backgroundColor: '#fff',
    color: '#333',
  },
  updateButton: {
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  updateButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  toastButton: {
    backgroundColor: '#FF9800',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
    width: '100%',
    marginBottom: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  toastButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 18,
  },
  instructionsContainer: {
    width: '100%',
    backgroundColor: 'rgba(245, 245, 245, 0.9)',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },
  instructionsTitle: {
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#555',
  },
  instruction: {
    marginBottom: 5,
    color: '#666',
    fontSize: 14,
  },
  link: {
    marginTop: 20,
    paddingVertical: 15,
  },
});