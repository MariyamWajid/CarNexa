import { StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>CarNexa</Text>
      <Text style={styles.tagline}>
        Your Smarter Automotive Journey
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
  },
  logo: {
    color: '#DEAC29',
    fontSize: 36,
    fontWeight: 'bold',
  },
  tagline: {
    color: '#F5F5F5',
    fontSize: 14,
    marginTop: 10,
  },
});