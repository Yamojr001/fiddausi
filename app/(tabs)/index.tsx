import { useState } from 'react';
import {
    Alert,
    Keyboard,
    ScrollView,
    StyleSheet,
    TextInput,
    TouchableOpacity
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AssignmentScreen() {
  const [userName, setUserName] = useState<string>('');
  const [greeting, setGreeting] = useState<string>('Hello World! Welcome!');

  const handleShowToast = () => {
    Alert.alert(
      'Toast Message',
      'Button clicked! This is your toast/snackbar message! 🎉',
      [{ text: 'OK' }]
    );
  };

  const updateGreeting = () => {
    if (userName.trim()) {
      setGreeting(`Hello, ${userName.trim()}! Welcome to our app! 👋`);
    } else {
      setGreeting('Hello World! Please enter your name.');
    }
    Keyboard.dismiss();
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* Header */}
        <Text style={styles.header}>Mobile app Assignment by fiddausi Lawal</Text>
        
        {/* Greeting Message */}
        <View style={styles.greetingContainer}>
          <Text style={styles.greetingText}>{greeting}</Text>
        </View>
        
        {/* Input Section */}
        <View style={styles.inputSection}>
          <Text style={styles.label}>Enter Your Name:</Text>
          <TextInput
            style={styles.input}
            placeholder="Type your name here..."
            value={userName}
            onChangeText={setUserName}
            onSubmitEditing={updateGreeting}
            returnKeyType="done"
          />
          <TouchableOpacity style={styles.updateButton} onPress={updateGreeting}>
            <Text style={styles.updateButtonText}>Update Greeting</Text>
          </TouchableOpacity>
        </View>
        
        {/* Toast Button */}
        {/* <TouchableOpacity style={styles.toastButton} onPress={handleShowToast}>
          <Text style={styles.toastButtonText}>Show Toast Message</Text>
        </TouchableOpacity> */}
      </ScrollView>
    </SafeAreaView>
  );
}

// Add View and Text imports if needed
import { Text, View } from 'react-native';

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#f5f5f5' },
  scrollContainer: { flexGrow: 1, justifyContent: 'center', padding: 20 },
  header: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', marginBottom: 30, color: '#2196F3' },
  greetingContainer: { backgroundColor: '#E3F2FD', padding: 20, borderRadius: 15, marginBottom: 25 },
  greetingText: { fontSize: 18, textAlign: 'center', color: '#1976D2' },
  inputSection: { backgroundColor: 'white', padding: 20, borderRadius: 15, marginBottom: 20 },
  label: { fontSize: 16, fontWeight: '600', marginBottom: 10, color: '#333' },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 10, padding: 15, fontSize: 16, marginBottom: 15 },
  updateButton: { backgroundColor: '#4CAF50', padding: 15, borderRadius: 10, alignItems: 'center' },
  updateButtonText: { color: 'white', fontWeight: 'bold', fontSize: 16 },
  toastButton: { backgroundColor: '#FF9800', padding: 20, borderRadius: 10, alignItems: 'center' },
  toastButtonText: { color: 'white', fontWeight: 'bold', fontSize: 18 },
});