
// import React from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   Pressable,
//   Alert,
// } from 'react-native';
// import { useRouter } from 'expo-router';
// import { useSafeAreaInsets } from 'react-native-safe-area-context';
// import { MaterialCommunityIcons } from '@expo/vector-icons';

// const C = {
//   background: '#060606',
//   navBackground: '#0E0E0E',
//   border: '#303030',
//   gold: '#B8860B',
//   grey: '#A6A6A6',
// };

// type BottomNavigationProps = {
//   activeTab: 'home' | 'decide' | 'agree' | 'explore' | 'profile';
// };

// export default function BottomNavigation({
//   activeTab,
// }: BottomNavigationProps) {
//   const router = useRouter();
//   const insets = useSafeAreaInsets();

//   const tabs = [
//     {
//       name: 'home',
//       label: 'Home',
//       icon: 'home-variant-outline' as const,
//     },
//     {
//       name: 'decide',
//       label: 'Decide',
//       icon: 'cog' as const,
//     },
//     {
//       name: 'agree',
//       label: 'Agree',
//       icon: 'account-group' as const,
//     },
//     {
//       name: 'explore',
//       label: 'Explore',
//       icon: 'compass-outline' as const,
//     },
//     {
//       name: 'profile',
//       label: 'Profile',
//       icon: 'account-outline' as const,
//     },
//   ];

//   const handleNavigation = (tab: string) => {
//     if (tab === 'home') {
//       router.replace('/');
//     } else if (tab === 'decide') {
//       router.replace('/decide');
//     } else {
//       Alert.alert(
//         tab.charAt(0).toUpperCase() + tab.slice(1),
//         'This feature will be available when its screen is implemented.',
//       );
//     }
//   };

//   return (
//     <View
//       style={[
//         styles.bottomBar,
//         { paddingBottom: Math.max(insets.bottom, 10) },
//       ]}
//     >
//       {tabs.map((tab) => {
//         const isActive = activeTab === tab.name;

//         return (
//           <Pressable
//             key={tab.name}
//             style={styles.tab}
//             onPress={() => handleNavigation(tab.name)}
//           >
//             <MaterialCommunityIcons
//               name={tab.icon}
//               size={22}
//               color={isActive ? C.gold : C.grey}
//             />

//             <Text
//               style={[
//                 styles.tabText,
//                 isActive
//                   ? styles.activeTabText
//                   : styles.inactiveTabText,
//               ]}
//             >
//               {tab.label}
//             </Text>
//           </Pressable>
//         );
//       })}
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   bottomBar: {
//     backgroundColor: C.navBackground,
//     borderTopWidth: 1,
//     borderTopColor: C.border,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-around',
//     paddingTop: 9,
//   },

//   tab: {
//     flex: 1,
//     alignItems: 'center',
//     justifyContent: 'center',
//     gap: 4,
//     minHeight: 45,
//   },

//   tabText: {
//     fontSize: 11,
//   },

//   activeTabText: {
//     color: C.gold,
//     fontWeight: '700',
//   },

//   inactiveTabText: {
//     color: C.grey,
//     fontWeight: '500',
//   },
// });



import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const C = {
  navBackground: '#0E0E0E',
  border: '#303030',
  gold: '#B8860B',
  grey: '#A6A6A6',
};

type TabName = 'home' | 'decide' | 'agree' | 'explore' | 'profile';

type BottomNavigationProps = {
  activeTab: TabName;
  onTabPress?: (tab: TabName) => void;
};

const tabs: {
  name: TabName;
  label: string;
  icon: React.ComponentProps<typeof MaterialCommunityIcons>['name'];
}[] = [
    {
      name: 'home',
      label: 'Home',
      icon: 'home-variant-outline',
    },
    {
      name: 'decide',
      label: 'Decide',
      icon: 'head-lightbulb-outline',
    },
    {
      name: 'agree',
      label: 'Agree',
      icon: 'account-group',
    },
    {
      name: 'explore',
      label: 'Explore',
      icon: 'compass-outline',
    },
    {
      name: 'profile',
      label: 'Profile',
      icon: 'account-outline',
    },
  ];

export default function BottomNavigation({
  activeTab, onTabPress,
}: BottomNavigationProps) {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const handleNavigation = (tab: TabName) => {
    if (onTabPress) {
      onTabPress(tab);
      return;
    }

    if (tab === 'home') {
      router.replace('/');
    } else if (tab === 'decide') {
      router.replace('/decide');
    } else {
      Alert.alert(
        tab.charAt(0).toUpperCase() + tab.slice(1),
        'This feature will be available when its screen is implemented.',
      );
    }
  };

  return (
    <View
      style={[
        styles.bottomBar,
        {
          paddingBottom: Math.max(insets.bottom, 10),
        },
      ]}
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.name;

        return (
          <Pressable
            key={tab.name}
            style={styles.tab}
            onPress={() => handleNavigation(tab.name)}
            accessibilityRole="button"
            accessibilityLabel={tab.label}
            accessibilityState={{ selected: isActive }}
          >
            <MaterialCommunityIcons
              name={tab.icon}
              size={22}
              color={isActive ? C.gold : C.grey}
            />

            <Text
              style={[
                styles.tabText,
                isActive
                  ? styles.activeTabText
                  : styles.inactiveTabText,
              ]}
            >
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    backgroundColor: C.navBackground,
    borderTopWidth: 1,
    borderTopColor: C.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingTop: 9,
  },

  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    minHeight: 45,
  },

  tabText: {
    fontSize: 11,
  },

  activeTabText: {
    color: C.gold,
    fontWeight: '700',
  },

  inactiveTabText: {
    color: C.grey,
    fontWeight: '500',
  },
});
