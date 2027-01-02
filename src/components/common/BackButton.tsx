
import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

type BackButtonProps = {
  fallbackRoute:
    | '/'
    | '/decide'
    | '/decide/catalogue'
    | '/guest-landing';
};

export default function BackButton({
  fallbackRoute,
}: BackButtonProps) {
  const router = useRouter();

  return (
    <Pressable
      style={styles.container}
      onPress={() => router.replace(fallbackRoute)}
      accessibilityRole="button"
      accessibilityLabel="Go back"
      hitSlop={8}
    >
      <MaterialCommunityIcons
        name="arrow-left"
        size={23}
        color="#F5F5F5"
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#1F1F1F',
    borderWidth: 1,
    borderColor: '#333333',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
