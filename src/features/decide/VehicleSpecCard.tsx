





import { View, StyleSheet } from 'react-native';
import type { ComponentProps } from 'react';
import { Ionicons } from '@expo/vector-icons';

import AppCard from '../../components/common/AppCard';
import AppText from '../../components/common/AppText';
import { colors } from '../../theme/colors';

type IconName = ComponentProps<typeof Ionicons>['name'];

type VehicleSpecCardProps = {
  icon: IconName;
  label: string;
  value: string;
};

export default function VehicleSpecCard({
  icon,
  label,
  value,
}: VehicleSpecCardProps) {
  return (
    <AppCard style={styles.card}>
      <View style={styles.iconContainer}>
        <Ionicons name={icon} size={21} color="#DEAC29" />
      </View>

      <AppText color={colors.secondary} size={12}>
        {label}
      </AppText>

      <AppText size={15} weight="semibold" style={styles.value}>
        {value}
      </AppText>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    minHeight: 115,
    padding: 13,
    marginBottom: 12,
    justifyContent: 'center',
    backgroundColor: colors.surface,
  },

  iconContainer: {
    width: 35,
    height: 35,
    borderRadius: 10,
    backgroundColor: '#252015',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 9,
  },

  value: {
    marginTop: 5,
  },
});
