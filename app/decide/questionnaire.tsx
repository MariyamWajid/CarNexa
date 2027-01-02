

import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  StatusBar,
  Pressable,
  Alert,
  Modal,
} from 'react-native';
import Slider from '@react-native-community/slider';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import AppText from '../../src/components/common/AppText';
import AppButton from '../../src/components/common/AppButton';
import AppInput from '../../src/components/common/AppInput';
import BackButton from '../../src/components/common/BackButton';
import BottomNavigation from '../../src/components/layout/BottomNavigation';
import { colors } from '../../src/theme/colors';

type Purchase = 'Cash' | 'Financing';
type Usage = 'City' | 'Highway' | 'Mixed';
type BootSpace = 'Compact' | 'Standard' | 'Large';
type Purpose = 'Family' | 'Personal' | 'Business' | 'Mixed';
type Priority = 'Fuel Efficiency' | 'Maintenance Cost' | 'Comfort & Ride';
type Level = 'Low' | 'Medium' | 'High';
type DropdownType = 'passengers' | 'body' | null;

const MIN = 5000;
const MAX = 50000;

const passengerOptions = [
  '1–2 Passengers',
  '2–3 Passengers',
  '4–5 Passengers',
  '6–7 Passengers',
  '8+ Passengers',
];

const bodyOptions = [
  'Sedan',
  'Hatchback',
  'SUV',
  'Crossover',
  'MPV',
  'Pickup',
];

const fuelOptions = ['Petrol', 'Hybrid', 'Diesel', 'Electric', 'No Preference'];
const transmissionOptions = ['Automatic', 'Manual', 'No Pref.'];
const bootOptions: BootSpace[] = ['Compact', 'Standard', 'Large'];
const purposeOptions: Purpose[] = ['Family', 'Personal', 'Business', 'Mixed'];
const priorityOptions: Priority[] = [
  'Fuel Efficiency',
  'Maintenance Cost',
  'Comfort & Ride',
];
const levels: Level[] = ['Low', 'Medium', 'High'];

function OptionButton({
  title,
  selected,
  onPress,
}: {
  title: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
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
}

export default function QuestionnaireScreen() {
  const [step, setStep] = useState(1);

  // Step 1
  const [minBudget, setMinBudget] = useState('3500000');
  const [maxBudget, setMaxBudget] = useState('6500000');
  const [purchase, setPurchase] = useState<Purchase>('Cash');
  const [distance, setDistance] = useState(15000);
  const [usage, setUsage] = useState<Usage>('Mixed');

  // Step 2
  const [passengers, setPassengers] = useState('4–5 Passengers');
  const [bootSpace, setBootSpace] = useState<BootSpace>('Standard');
  const [purpose, setPurpose] = useState<Purpose>('Family');
  const [priorities, setPriorities] = useState<string[]>([
    'Comfort',
    'Safety',
  ]);

  // Step 3
  // Fuel Type is single-select: only one option can be active at a time.
  const [fuel, setFuel] = useState<string>('Petrol');
  const [transmission, setTransmission] = useState('Automatic');
  const [body, setBody] = useState('Sedan');
  const [weights, setWeights] = useState<Record<Priority, Level>>({
    'Fuel Efficiency': 'High',
    'Maintenance Cost': 'High',
    'Comfort & Ride': 'Medium',
  });

  const [dropdown, setDropdown] = useState<DropdownType>(null);

  const format = (value: number) => value.toLocaleString('en-US');

  // Only High priority weights are highlighted in the review summary.
  const highPriorities = priorityOptions
    .filter((item) => weights[item] === 'High')
    .map((item) => item === 'Maintenance Cost' ? 'Maintenance' : item);

  const togglePriority = (item: string) => {
    setPriorities((current) =>
      current.includes(item)
        ? current.filter((value) => value !== item)
        : [...current, item],
    );
  };

  // Selecting a fuel type replaces the previously selected option.
  const selectFuel = (item: string) => {
    setFuel(item);
  };

  const continueStepOne = () => {
    const min = Number(minBudget);
    const max = Number(maxBudget);

    if (!minBudget.trim() || !maxBudget.trim() || min <= 0 || max <= 0) {
      Alert.alert('Invalid Budget', 'Enter valid budget values.');
      return;
    }

    if (min >= max) {
      Alert.alert('Invalid Range', 'Maximum budget must be greater than minimum budget.');
      return;
    }

    setStep(2);
  };

  // Step 3 continues to the final review screen.
  const continueStepThree = () => {
    setStep(4);
  };

  // Show a clear message until the recommendation engine is connected.
  const generateRecommendations = () => {
    Alert.alert(
      'Ready for Recommendations',
      'Your questionnaire inputs are ready. Recommendation generation will be connected to the CarNexa engine.',
    );
  };

  const dropdownOptions =
    dropdown === 'passengers' ? passengerOptions : bodyOptions;

  const selectDropdownOption = (item: string) => {
    if (dropdown === 'passengers') setPassengers(item);
    if (dropdown === 'body') setBody(item);
    setDropdown(null);
  };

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
            <BackButton
              fallbackRoute="/decide"
              onPress={step > 1 ? () => setStep(step - 1) : undefined}
            />

            <AppText color={colors.primary} weight="bold" size={14}>
              Step {step} of 4
            </AppText>
          </View>

          {step === 1 && (
            <>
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
                  {(['Cash', 'Financing'] as Purchase[]).map((item) => (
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
                  {(['City', 'Highway', 'Mixed'] as Usage[]).map((item) => (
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
                <AppButton title="Continue" onPress={continueStepOne} />
              </View>
            </>
          )}

          {step === 2 && (
            <>
              <View style={styles.intro}>
                <AppText size={27} weight="bold">
                  Family & Requirements
                </AppText>
                <AppText size={13} color={colors.secondary}>
                  Tell us who will travel and what matters most.
                </AppText>
              </View>

              <View style={styles.section}>
                <AppText weight="bold" size={13}>
                  Family Members / Passengers
                </AppText>
                <Pressable
                  style={styles.dropdown}
                  onPress={() => setDropdown('passengers')}
                >
                  <AppText size={14}>{passengers}</AppText>
                  <MaterialCommunityIcons
                    name="chevron-down"
                    size={21}
                    color={colors.secondary}
                  />
                </Pressable>
              </View>

              <View style={styles.section}>
                <AppText weight="bold" size={13}>Boot / Luggage Space</AppText>
                <View style={styles.row}>
                  {bootOptions.map((item) => (
                    <OptionButton
                      key={item}
                      title={item}
                      selected={bootSpace === item}
                      onPress={() => setBootSpace(item)}
                    />
                  ))}
                </View>
              </View>

              <View style={styles.section}>
                <AppText weight="bold" size={13}>Main Vehicle Purpose</AppText>
                <View style={styles.purposeGrid}>
                  {purposeOptions.map((item) => (
                    <View key={item} style={styles.purposeItem}>
                      <OptionButton
                        title={item}
                        selected={purpose === item}
                        onPress={() => setPurpose(item)}
                      />
                    </View>
                  ))}
                </View>
              </View>

              <View style={styles.section}>
                <AppText weight="bold" size={13}>Key Priorities</AppText>
                <View style={styles.priorityRow}>
                  {['Comfort', 'Safety', 'Rear Space'].map((item) => {
                    const selected = priorities.includes(item);

                    return (
                      <Pressable
                        key={item}
                        onPress={() => togglePriority(item)}
                        style={[
                          styles.priority,
                          selected && styles.prioritySelected,
                        ]}
                      >
                        <MaterialCommunityIcons
                          name={selected ? 'radiobox-marked' : 'radiobox-blank'}
                          size={16}
                          color={selected ? colors.primary : colors.white}
                        />
                        <AppText
                          size={11}
                          weight="semibold"
                          color={selected ? colors.primary : colors.white}
                        >
                          {item}
                        </AppText>
                      </Pressable>
                    );
                  })}
                </View>
              </View>

              <View style={styles.continue}>
                <AppButton title="Continue" onPress={() => setStep(3)} />
              </View>
            </>
          )}

          {step === 3 && (
            <>
              <View style={styles.intro}>
                <AppText size={27} weight="bold">
                  Preferences & Priorities
                </AppText>
                <AppText size={13} color={colors.secondary}>
                  Select what you prefer, or choose No Preference where flexible.
                </AppText>
              </View>

              {/* Fuel Type: single-select radio options */}
              <View style={styles.section}>
                <AppText weight="bold" size={14}>Fuel Type</AppText>
                <View style={styles.fuelRow}>
                  {fuelOptions.map((item) => {
                    // Radio selection: exactly one fuel option is selected.
                    const selected = fuel === item;

                    return (
                      <Pressable
                        key={item}
                        onPress={() => selectFuel(item)}
                        style={[
                          styles.fuelChip,
                          selected && styles.selected,
                        ]}
                      >
                        <MaterialCommunityIcons
                          name={selected ? 'radiobox-marked' : 'radiobox-blank'}
                          size={17}
                          color={selected ? colors.primary : colors.secondary}
                        />
                        <AppText
                          size={12}
                          color={selected ? colors.primary : colors.white}
                          weight="medium"
                        >
                          {item}
                        </AppText>
                      </Pressable>
                    );
                  })}
                </View>
              </View>

              <View style={styles.section}>
                <AppText weight="bold" size={14}>Transmission</AppText>
                <View style={styles.row}>
                  {transmissionOptions.map((item) => (
                    <OptionButton
                      key={item}
                      title={item}
                      selected={transmission === item}
                      onPress={() => setTransmission(item)}
                    />
                  ))}
                </View>
              </View>

              <View style={styles.section}>
                <AppText weight="bold" size={14}>Preferred Body Type</AppText>
                <Pressable
                  style={styles.dropdown}
                  onPress={() => setDropdown('body')}
                >
                  <AppText size={14}>{body}</AppText>
                  <MaterialCommunityIcons
                    name="chevron-down"
                    size={21}
                    color={colors.secondary}
                  />
                </Pressable>
              </View>

              <View style={styles.weightsCard}>
                <AppText weight="bold" size={15}>Priority Weights</AppText>

                {priorityOptions.map((item) => (
                  <View key={item} style={styles.weightRow}>
                    <AppText size={13}>{item}</AppText>
                    <View style={styles.levelOptions}>
                      {levels.map((level) => (
                        <Pressable
                          key={level}
                          onPress={() =>
                            setWeights((current) => ({
                              ...current,
                              [item]: level,
                            }))
                          }
                          style={[
                            styles.levelButton,
                            weights[item] === level && styles.selected,
                          ]}
                        >
                          <AppText
                            size={11}
                            weight="semibold"
                            color={
                              weights[item] === level
                                ? colors.primary
                                : colors.white
                            }
                          >
                            {level}
                          </AppText>
                        </Pressable>
                      ))}
                    </View>
                  </View>
                ))}
              </View>

              <View style={styles.continue}>
                <AppButton title="Continue" onPress={continueStepThree} />
              </View>
            </>
          )}

          {/* Step 4: Review all questionnaire answers before generating recommendations. */}
          {step === 4 && (
            <>
              <View style={styles.reviewIntro}>
                <AppText size={27} weight="bold">
                  Review & Confirm
                </AppText>
                <AppText size={13} color={colors.secondary}>
                  Verify your inputs before CarNexa runs its deterministic matching.
                </AppText>
              </View>

              {/* Budget and driving details */}
              <View style={styles.reviewCard}>
                <View style={styles.reviewTitleRow}>
                  <AppText size={15} weight="bold">
                    Budget & Usage
                  </AppText>
                  <Pressable onPress={() => setStep(1)} hitSlop={8}>
                    <AppText size={11} weight="bold" color={colors.primary}>
                      Edit
                    </AppText>
                  </Pressable>
                </View>

                <AppText size={12} weight="semibold" color={colors.primary}>
                  Rs. {format(Number(minBudget))} – Rs. {format(Number(maxBudget))}
                </AppText>
                <AppText size={11} color={colors.secondary}>
                  {purchase} • {format(distance)} km/yr • {usage}
                </AppText>
              </View>

              {/* Family and vehicle requirements */}
              <View style={styles.reviewCard}>
                <View style={styles.reviewTitleRow}>
                  <AppText size={15} weight="bold">
                    Family & Requirements
                  </AppText>
                  <Pressable onPress={() => setStep(2)} hitSlop={8}>
                    <AppText size={11} weight="bold" color={colors.primary}>
                      Edit
                    </AppText>
                  </Pressable>
                </View>

                <AppText size={11} color={colors.secondary}>
                  {passengers} • {bootSpace} Boot • {purpose}
                </AppText>
                <AppText size={11} color={colors.secondary}>
                  Priorities: {priorities.length > 0 ? priorities.join(', ') : 'None selected'}
                </AppText>
              </View>

              {/* Fuel, transmission, body type and priority weights */}
              <View style={styles.reviewCard}>
                <View style={styles.reviewTitleRow}>
                  <AppText size={15} weight="bold">
                    Preferences
                  </AppText>
                  <Pressable onPress={() => setStep(3)} hitSlop={8}>
                    <AppText size={11} weight="bold" color={colors.primary}>
                      Edit
                    </AppText>
                  </Pressable>
                </View>

                <AppText size={11} color={colors.secondary}>
                  {fuel} • {transmission} • {body}
                </AppText>
                <AppText size={11} color={colors.secondary}>
                  High Priority: {highPriorities.length > 0 ? highPriorities.join(', ') : 'None'}
                </AppText>
              </View>

              {/* Dataset coverage note */}
              <View style={styles.reviewNote}>
                <AppText size={11} color={colors.secondary}>
                  Recommendations depend on the available CarNexa vehicle dataset and reported data coverage.
                </AppText>
              </View>

              <View style={styles.reviewContinue}>
                <AppButton
                  title="Generate Recommendations"
                  onPress={generateRecommendations}
                />
              </View>
            </>
          )}
        </ScrollView>

        <Modal
          visible={dropdown !== null}
          transparent
          animationType="fade"
          onRequestClose={() => setDropdown(null)}
        >
          <View style={styles.modalOverlay}>
            <Pressable
              style={StyleSheet.absoluteFill}
              onPress={() => setDropdown(null)}
            />
            <View style={styles.modalContent}>
              <AppText size={16} weight="bold">
                {dropdown === 'body' ? 'Preferred Body Type' : 'Family Members / Passengers'}
              </AppText>

              {dropdownOptions.map((item) => {
                const selected =
                  dropdown === 'body' ? body === item : passengers === item;

                return (
                  <Pressable
                    key={item}
                    style={[
                      styles.passengerOption,
                      selected && styles.selected,
                    ]}
                    onPress={() => selectDropdownOption(item)}
                  >
                    <AppText
                      size={14}
                      color={selected ? colors.primary : colors.white}
                    >
                      {item}
                    </AppText>
                    {selected && (
                      <MaterialCommunityIcons
                        name="check"
                        size={18}
                        color={colors.primary}
                      />
                    )}
                  </Pressable>
                );
              })}
            </View>
          </View>
        </Modal>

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
    height: 65,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    borderBottomWidth: 1,
    borderColor: colors.border,
  },
  intro: { marginTop: 23, marginBottom: 22, gap: 8 },
  row: { flexDirection: 'row', gap: 10 },
  input: { flex: 1, marginBottom: 0 },
  inputField: { height: 43, fontSize: 13, borderRadius: 11 },
  section: { marginTop: 20, gap: 10 },
  option: {
    flex: 1,
    height: 42,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selected: { borderColor: colors.primary, backgroundColor: '#19160D' },
  distanceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  slider: { height: 45, justifyContent: 'center', marginHorizontal: 3 },
  track: {
    position: 'absolute',
    width: '100%',
    height: 12,
    borderRadius: 20,
    backgroundColor: '#414141',
  },
  fill: {
    position: 'absolute',
    left: 0,
    height: 12,
    borderRadius: 20,
    backgroundColor: colors.primary,
  },
  nativeSlider: {
    position: 'absolute',
    left: -5,
    right: -5,
    width: 'auto',
    height: 45,
  },
  labels: { flexDirection: 'row', justifyContent: 'space-between' },
  dropdown: {
    height: 42,
    paddingHorizontal: 14,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 11,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  purposeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  purposeItem: { width: '48%' },
  priorityRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  priority: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 5,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
  },
  prioritySelected: { borderColor: colors.primary, backgroundColor: '#19160D' },
  fuelRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  fuelChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 8,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
  },
  weightsCard: {
    marginTop: 20,
    padding: 14,
    gap: 15,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
  },
  weightRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  levelOptions: { flexDirection: 'row', gap: 5 },
  levelButton: {
    minWidth: 43,
    height: 29,
    paddingHorizontal: 7,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surfaceHigh,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
  },
  continue: { marginTop: 24, marginBottom: 15 },

  // Step 4: Review & Confirm layout.
  reviewIntro: { marginTop: 18, marginBottom: 14, gap: 5 },
  reviewCard: {
    marginTop: 8,
    padding: 14,
    gap: 6,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
  },
  reviewTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 1,
  },
  reviewNote: {
    marginTop: 14,
    padding: 10,
    backgroundColor: '#222222',
    borderRadius: 12,
  },
  reviewContinue: { marginTop: 14, marginBottom: 15 },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    paddingHorizontal: 25,
  },
  modalContent: {
    backgroundColor: colors.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 18,
    gap: 12,
  },
  passengerOption: {
    minHeight: 42,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 9,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});