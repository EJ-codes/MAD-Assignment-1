import React, { useState } from 'react';
import { View, Text, TextInput, ImageBackground, Image } from 'react-native';
import { GlobalStyles } from '../styles/GlobalStyles';

export default function ProfileScreen() {

  const [name, setName] = useState('');
  const [age, setAge] = useState('');

  return (
    <ImageBackground
      source={require('../assets/bg.jpg')}
      style={GlobalStyles.background}
    >
      <View style={GlobalStyles.overlay}>

        <Text style={GlobalStyles.title}>Emahil LearnHub</Text>

        <Image
         source={require('../assets/dp.png')}  
        style={{
          width: 180,
          height: 180,
          borderRadius: 90,   
          marginVertical: 20,
          borderWidth: 3,
          borderColor: 'white'
        }}
        resizeMode="cover"
      />

        <TextInput
          placeholder="Enter Your Full Name"
          style={{
            width: '100%',
            backgroundColor: '#ddd',
            padding: 15,
            borderRadius: 12,
            marginVertical: 10
          }}
          value={name}
          onChangeText={setName}
        />

        <TextInput
          placeholder="Enter Your Age"
          style={{
            width: '100%',
            backgroundColor: '#ddd',
            padding: 15,
            borderRadius: 12,
            marginVertical: 10
          }}
          value={age}
          onChangeText={setAge}
          keyboardType="numeric"
        />

        <Text style={{ color: 'white', marginTop: 20 }}>
          My name is {name}
        </Text>

        <Text style={{ color: 'white' }}>
          I am {age} years old
        </Text>

      </View>
    </ImageBackground>
  );
}