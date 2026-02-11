import { useState } from 'react';
import {
    Keyboard,
    SafeAreaView,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import Toast from 'react-native-toast-message';

export default function App() {
  const [userName, setUserName] = useState('');
  const [greeting, setGreeting] = useState('Welcome!');

  const handleButtonPress = () => {
    Toast.show({
      type: 'success',
      text1: 'Hello! 👋',
      text2: 'You are Very beautiful!',
      position: 'bottom',
      bottomOffset: 100,
    });
  };

  const updateGreeting = () => {
    if (userName.trim()) {
      setGreeting(`Hello, ${userName}! 👋`);
      Toast.show({
        type: 'info',
        text1: 'Greeting Updated!',
        text2: `Welcome ${userName}`,
        position: 'top',
      });
    } else {
      setGreeting('Welcome! Please enter your name.');
    }
    Keyboard.dismiss();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.header}>Hello World App</Text>
        
        <View style={styles.greetingContainer}>
          <Text style={styles.greetingText}>{greeting}</Text>
        </View>

        <View style={styles.inputSection}>
          <Text style={styles.label}>Enter Your Name:</Text>
          <TextInput
            style={styles.input}
            placeholder="Type your name here"
            value={userName}
            onChangeText={setUserName}
            onSubmitEditing={updateGreeting}
            returnKeyType="done"
          />
          
          <TouchableOpacity 
            style={styles.updateButton}
            onPress={updateGreeting}
          >
            <Text style={styles.updateButtonText}>Update Greeting</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity 
          style={styles.toastButton}
          onPress={handleButtonPress}
        >
          <Text style={styles.toastButtonText}>Show Toast Message</Text>
        </TouchableOpacity>
      </View>
      <Toast />
    </SafeAreaView>
  );
}
