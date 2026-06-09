import { StyleSheet } from 'react-native';

export const GlobalStyles = StyleSheet.create({

  background: {
    flex: 1,
  },

  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.65)', 
    paddingHorizontal: 20,
    paddingTop: 60,
    alignItems: 'center',
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center'
  },

  subtitle: {
    fontSize: 14,
    color: '#ccc',
    marginBottom: 20
  },

  button: {
    width: '90%',
    backgroundColor: '#E5E5E5',
    paddingVertical: 15,
    borderRadius: 15,
    alignItems: 'center',
    marginVertical: 10
  },

  buttonText: {
    fontWeight: 'bold',
    fontSize: 16
  }

});