import React, { useState } from 'react';
import {
  View,
  Text,
  Switch,
  TouchableOpacity,
  StyleSheet
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function SettingsScreen({ navigation }) {

  const [isDarkMode, setIsDarkMode] = useState(false);

  return (
    <View style={[
      styles.container,
      { backgroundColor: isDarkMode ? '#000' : '#3a3a3a' }
    ]}>

      {/* Main Card */}
      <View style={[
        styles.card,
        { backgroundColor: isDarkMode ? '#111' : 'rgba(255,255,255,0.08)' }
      ]}>

        <TouchableOpacity style={styles.row}>
          <Text style={[styles.rowText, { color: isDarkMode ? '#fff' : '#fff' }]}>
            Profile details
          </Text>
          <Ionicons name="chevron-forward" size={18} color="white" />
        </TouchableOpacity>

        <View style={styles.divider} />

        <TouchableOpacity style={styles.row}>
          <Text style={styles.rowText}>Password</Text>
          <Ionicons name="chevron-forward" size={18} color="white" />
        </TouchableOpacity>

        <View style={styles.divider} />

        <TouchableOpacity style={styles.row}>
          <Text style={styles.rowText}>Notifications</Text>
          <Ionicons name="chevron-forward" size={18} color="white" />
        </TouchableOpacity>

        <View style={styles.divider} />

        <View style={[styles.row, { justifyContent: 'space-between' }]}>
          <Text style={styles.rowText}>Dark Mode</Text>
          <Switch
            value={isDarkMode}
            onValueChange={() => setIsDarkMode(!isDarkMode)}
            trackColor={{ false: '#767577', true: '#4CAF50' }}
            thumbColor={isDarkMode ? '#fff' : '#f4f3f4'}
          />
        </View>

      </View>

      {/* Second Card */}
      <View style={[
        styles.card,
        { backgroundColor: isDarkMode ? '#111' : 'rgba(255,255,255,0.08)' }
      ]}>

        <TouchableOpacity style={styles.row}>
          <Text style={styles.rowText}>About application</Text>
        </TouchableOpacity>

        <View style={styles.divider} />

        <TouchableOpacity style={styles.row}>
          <Text style={styles.rowText}>Help/FAQs</Text>
        </TouchableOpacity>

        <View style={styles.divider} />

        <TouchableOpacity style={styles.row}>
          <Text style={{ color: 'red' }}>Deactivate my account</Text>
        </TouchableOpacity>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },

  card: {
    width: '100%',
    borderRadius: 15,
    padding: 15,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)'
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12
  },

  rowText: {
    color: 'white',
    fontSize: 16
  },

  divider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.2)'
  }
});