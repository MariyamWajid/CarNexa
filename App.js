
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <Text style={styles.logo}>CarNexa</Text>

      <Text style={styles.tagline}>
        Your Automotive Decision Partner
      </Text>

      <Text style={styles.description}>
        Decide. Agree. Drive.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#060606',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  logo: {
    color: '#DEAC29',
    fontSize: 42,
    fontWeight: 'bold',
  },

  tagline: {
    color: '#FFFFFF',
    fontSize: 17,
    marginTop: 12,
  },

  description: {
    color: '#DEAC29',
    fontSize: 14,
    marginTop: 20,
  },
});
