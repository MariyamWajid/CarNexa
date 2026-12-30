
import { View, StyleSheet, ViewProps } from 'react-native';
import { colors } from '../../theme/colors';

type AppCardProps = ViewProps & {
  children: React.ReactNode;
};

export default function AppCard({ children, style, ...rest }: AppCardProps) {
  return (
    <View style={[styles.card, style]} {...rest}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surfaceHigh,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
});
