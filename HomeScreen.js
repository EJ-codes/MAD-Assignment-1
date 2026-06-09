import React from 'react';
import { View, Text, Image, TouchableOpacity, ImageBackground } from 'react-native';
import { GlobalStyles } from '../styles/GlobalStyles';

export default function HomeScreen({ navigation }) {
  return (
    <ImageBackground
      source={require('../assets/bg.jpg')}
      style={GlobalStyles.background}
      resizeMode="cover"
    >
      <View style={GlobalStyles.overlay}>

        <Text style={GlobalStyles.title}>Emahil LearnHub</Text>
        <Text style={GlobalStyles.subtitle}>Our Hub For Smart Learning</Text>

        <Image
          source={require('../assets/logo.png')}
          style={{ width: 170, height: 170, marginVertical: 20 }}
          resizeMode="contain"
        />

        <TouchableOpacity
          style={GlobalStyles.button}
          onPress={() => navigation.navigate('Profile')}
        >
          <Text style={GlobalStyles.buttonText}>Profile</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={GlobalStyles.button}
          onPress={() => navigation.navigate('Contact')}
        >
          <Text style={GlobalStyles.buttonText}>Contact</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={GlobalStyles.button}
          onPress={() => navigation.navigate('Settings')}
        >
          <Text style={GlobalStyles.buttonText}>Settings</Text>
        </TouchableOpacity>

      </View>
    </ImageBackground>
  );
}