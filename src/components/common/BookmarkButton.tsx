
import { Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { colors } from '../../theme/colors';

type BookmarkButtonProps = {
  isBookmarked: boolean;
  onPress: () => void;
  size?: number;
};

export default function BookmarkButton({
  isBookmarked,
  onPress,
  size = 23,
}: BookmarkButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      style={styles.container}
      accessibilityRole="button"
      accessibilityLabel={
        isBookmarked ? 'Remove saved vehicle' : 'Save vehicle'
      }
      hitSlop={8}
    >
      <Ionicons
        name={isBookmarked ? 'bookmark' : 'bookmark-outline'}
        size={size}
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
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surfaceHigh,
    borderWidth: 1,
    borderColor: colors.border,
  },
});
