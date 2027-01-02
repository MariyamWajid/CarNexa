// import React from 'react';
// import { Pressable, StyleSheet } from 'react-native';
// import { MaterialCommunityIcons } from '@expo/vector-icons';
// import { useRouter } from 'expo-router';

// type BackButtonProps = {
//   fallbackRoute:
//     | '/'
//     | '/decide'
//     | '/decide/catalogue'
//     | '/guest-landing';

//   // Optional custom action for multi-step screens.
//   onPress?: () => void;
// };

// export default function BackButton({
//   fallbackRoute,
//   onPress,
// }: BackButtonProps) {
//   const router = useRouter();

//   // Use custom action if provided; otherwise navigate to fallback route.
//   const handlePress = () => {
//     if (onPress) {
//       onPress();
//     } else {
//       router.replace(fallbackRoute);
//     }
//   };

//   return (
//     <Pressable
//       style={styles.container}
//       onPress={handlePress}
//       accessibilityRole="button"
//       accessibilityLabel="Go back"
//       hitSlop={8}
//     >
//       <MaterialCommunityIcons
//         name="arrow-left"
//         size={23}
//         color="#F5F5F5"
//       />
//     </Pressable>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     width: 40,
//     height: 40,
//     borderRadius: 20,
//     backgroundColor: '#1F1F1F',
//     borderWidth: 1,
//     borderColor: '#333333',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
// });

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
  // Optional custom action for multi-step screens.
  onPress?: () => void;
};

export default function BackButton({
  fallbackRoute,
  onPress,
}: BackButtonProps) {
  const router = useRouter();

  // Use the custom action when provided; otherwise keep the existing route behavior.
  const handlePress = () => {
    if (onPress) {
      onPress();
    } else {
      router.replace(fallbackRoute);
    }
  };

  return (
    <Pressable
      style={styles.container}
      onPress={handlePress}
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
