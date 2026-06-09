import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ImageBackground,
  Alert
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { GlobalStyles } from '../styles/GlobalStyles';

export default function ContactScreen() {

  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSend = () => {
    Alert.alert("Message Sent", "Your message has been sent successfully!");
  };

  return (
    <ImageBackground
      source={require('../assets/bg.jpg')}
      style={{ flex: 1 }}
      resizeMode="cover"
    >
      <View style={GlobalStyles.overlay}>

        <Text style={GlobalStyles.title}>Emahil LearnHub</Text>

        <Image
          source={require('../assets/logo.png')}
          style={{ width: 160, height: 160, marginVertical: 20 }}
          resizeMode="contain"
        />

        <Text style={{
          fontSize: 20,
          fontWeight: 'bold',
          color: 'white',
          marginBottom: 15
        }}>
          Contact Us
        </Text>

        {/* Email Field */}
        <View style={{
          width: '100%',
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: 'rgba(255,255,255,0.85)',
          borderRadius: 15,
          paddingHorizontal: 15,
          marginBottom: 15
        }}>
          <Ionicons name="mail" size={20} color="black" />
          <TextInput
            placeholder="Email"
            style={{ flex: 1, paddingVertical: 12, marginLeft: 10 }}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
          />
        </View>

        {/* Message Box */}
        <TextInput
          placeholder="Enter your message"
          multiline
          numberOfLines={5}
          style={{
            width: '100%',
            height: 150,
            backgroundColor: 'rgba(255,255,255,0.85)',
            borderRadius: 15,
            padding: 15,
            textAlignVertical: 'top',
            marginBottom: 25
          }}
          value={message}
          onChangeText={setMessage}
        />

        {/* Send Button */}
        <TouchableOpacity
          onPress={handleSend}
          style={{
            backgroundColor: '#E5E5E5',
            paddingVertical: 12,
            paddingHorizontal: 40,
            borderRadius: 15
          }}
        >
          <Text style={{
            fontWeight: 'bold',
            fontSize: 16
          }}>
            Send
          </Text>
        </TouchableOpacity>

      </View>
    </ImageBackground>
  );
}