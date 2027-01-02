
import React, { useState } from 'react';
import {
  View, StyleSheet, ScrollView, StatusBar,
  Pressable, Alert,
} from 'react-native';
import Slider from '@react-native-community/slider';
import { SafeAreaView } from 'react-native-safe-area-context';

import AppText from '../../src/components/common/AppText';
import AppButton from '../../src/components/common/AppButton';
import AppInput from '../../src/components/common/AppInput';
import BackButton from '../../src/components/common/BackButton';
import BottomNavigation from '../../src/components/layout/BottomNavigation';
import { colors } from '../../src/theme/colors';

type Option = 'City' | 'Highway' | 'Mixed' | 'Cash' | 'Financing';

const MIN = 5000;
const MAX = 50000;

export default function QuestionnaireScreen() {
  const [minBudget, setMinBudget] = useState('3500000');
  const [maxBudget, setMaxBudget] = useState('6500000');
  const [purchase, setPurchase] = useState<Option>('Cash');
  const [distance, setDistance] = useState(15000);
  const [usage, setUsage] = useState<Option>('Mixed');

  const format = (n: number) => n.toLocaleString('en-US');

  const continueNext = () => {
    const min = Number(minBudget);
    const max = Number(maxBudget);

    if (!minBudget || !maxBudget || min <= 0 || max <= 0) {
      return Alert.alert('Invalid Budget', 'Enter valid budget values.');
    }

    if (min >= max) {
      return Alert.alert('Invalid Range', 'Maximum budget must be greater than minimum budget.');
    }

    Alert.alert(
      'Step 1 Completed',
      `Min: PKR ${format(min)}\nMax: PKR ${format(max)}\nPurchase: ${purchase}\nDistance: ${format(distance)} km/yr\nUsage: ${usage}`
    );
  };

  const OptionButton = ({
    title, selected, onPress,
  }: {
    title: Option;
    selected: boolean;
    onPress: () => void;
  }) => (
    <Pressable
      onPress={onPress}
      style={[styles.option, selected && styles.selected]}
    >
      <AppText
        size={13}
        weight="semibold"
        color={selected ? colors.primary : colors.white}
      >
        {title}
      </AppText>
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar barStyle="light-content" />

      <View style={styles.container}>
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.header}>
            <BackButton fallbackRoute="/decide" />
            <AppText color={colors.primary} weight="bold" size={14}>
              Step 1 of 4
            </AppText>
          </View>

          <View style={styles.intro}>
            <AppText size={27} weight="bold">Budget & Usage</AppText>
            <AppText size={13} color={colors.secondary}>
              Set your PKR budget range and typical driving distance.
            </AppText>
          </View>

          <View style={styles.row}>
            <AppInput
              label="Min Budget (PKR)"
              placeholder="Rs. 3,500,000"
              value={minBudget}
              onChangeText={setMinBudget}
              keyboardType="numeric"
              containerStyle={styles.input}
              inputStyle={styles.inputField}
            />
            <AppInput
              label="Max Budget (PKR)"
              placeholder="Rs. 6,500,000"
              value={maxBudget}
              onChangeText={setMaxBudget}
              keyboardType="numeric"
              containerStyle={styles.input}
              inputStyle={styles.inputField}
            />
          </View>

          <View style={styles.section}>
            <AppText weight="bold" size={14}>Purchase Preference</AppText>
            <View style={styles.row}>
              {(['Cash', 'Financing'] as Option[]).map(item => (
                <OptionButton
                  key={item}
                  title={item}
                  selected={purchase === item}
                  onPress={() => setPurchase(item)}
                />
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <View style={styles.distanceHeader}>
              <AppText weight="bold" size={14}>
                Annual Driving Distance
              </AppText>
              <AppText color={colors.primary} weight="bold" size={13}>
                {format(distance)} km/yr
              </AppText>
            </View>

            <View style={styles.slider}>
              <View style={styles.track} />
              <View
                style={[
                  styles.fill,
                  { width: `${((distance - MIN) / (MAX - MIN)) * 100}%` },
                ]}
              />
              <Slider
                style={styles.nativeSlider}
                minimumValue={MIN}
                maximumValue={MAX}
                step={1000}
                value={distance}
                onValueChange={setDistance}
                minimumTrackTintColor="transparent"
                maximumTrackTintColor="transparent"
                thumbTintColor="#E5B52D"
              />
            </View>

            <View style={styles.labels}>
              <AppText size={11} color={colors.secondary}>5,000 km</AppText>
              <AppText size={11} color={colors.secondary}>50,000 km</AppText>
            </View>
          </View>

          <View style={styles.section}>
            <AppText weight="bold" size={14}>Main Usage</AppText>
            <View style={styles.row}>
              {(['City', 'Highway', 'Mixed'] as Option[]).map(item => (
                <OptionButton
                  key={item}
                  title={item}
                  selected={usage === item}
                  onPress={() => setUsage(item)}
                />
              ))}
            </View>
          </View>

          <View style={styles.continue}>
            <AppButton title="Continue" onPress={continueNext} />
          </View>
        </ScrollView>

        <BottomNavigation activeTab="decide" />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: 20, paddingBottom: 110 },
  header: {
    height: 65, flexDirection: 'row',
    alignItems: 'center', gap: 14,
    borderBottomWidth: 1, borderColor: colors.border,
  },
  intro: { marginTop: 23, marginBottom: 25, gap: 8 },
  row: { flexDirection: 'row', gap: 10 },
  input: { flex: 1, marginBottom: 0 },
  inputField: { height: 43, fontSize: 13, borderRadius: 11 },
  section: { marginTop: 24, gap: 11 },
  option: {
    flex: 1, height: 45,
    backgroundColor: colors.surface,
    borderWidth: 1, borderColor: colors.border,
    borderRadius: 12,
    alignItems: 'center', justifyContent: 'center',
  },
  selected: {
    borderColor: colors.primary,
    backgroundColor: '#19160D',
  },
  distanceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  slider: { height: 45, justifyContent: 'center', marginHorizontal: 3 },
  track: {
    position: 'absolute', width: '100%',
    height: 12, borderRadius: 20, backgroundColor: '#414141',
  },
  fill: {
    position: 'absolute', left: 0,
    height: 12, borderRadius: 20, backgroundColor: colors.primary,
  },
  nativeSlider: {
    position: 'absolute', left: -5, right: -5,
    width: 'auto', height: 45,
  },
  labels: { flexDirection: 'row', justifyContent: 'space-between' },
  continue: { marginTop: 25, marginBottom: 15 },
});
