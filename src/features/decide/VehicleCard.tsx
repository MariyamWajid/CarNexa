
import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  Pressable,
  ImageSourcePropType,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const C = {
  background: '#060606',
  surface: '#121212',
  border: '#303030',
  gold: '#B8860B',
  white: '#F5F5F5',
  grey: '#A6A6A6',
};

export type Vehicle = {
  id: string;
  name: string;
  year: string;
  body: string;
  fuel: string;
  transmission: string;
  price: string;
  note?: string;
  image: ImageSourcePropType;
  searchText: string;
};

type VehicleCardProps = {
  vehicle: Vehicle;
  saved: boolean;
  onToggleSave: () => void;
  onViewDetails: () => void;
};

export function VehicleCard({
  vehicle,
  saved,
  onToggleSave,
  onViewDetails,
}: VehicleCardProps) {
  return (
    <View style={styles.card}>
      {/* Vehicle Image */}
      <View style={styles.imageContainer}>
        <Image
          source={vehicle.image}
          style={styles.image}
          resizeMode="cover"
        />
      </View>

      {/* Vehicle Information */}
      <View style={styles.content}>
        <View style={styles.titleRow}>
          <Text style={styles.vehicleName} numberOfLines={1}>
            {vehicle.name}
          </Text>

          <Pressable
            onPress={onToggleSave}
            style={styles.bookmarkButton}
            accessibilityRole="button"
            accessibilityLabel={
              saved ? 'Remove bookmark' : 'Save vehicle'
            }
          >
            <MaterialCommunityIcons
              name={saved ? 'bookmark' : 'bookmark-outline'}
              size={19}
              color={saved ? C.gold : C.grey}
            />
          </Pressable>
        </View>

        <Text style={styles.specifications}>
          {vehicle.year} • {vehicle.body} • {vehicle.fuel} •{' '}
          {vehicle.transmission}
        </Text>

        <View style={styles.bottomRow}>
          <View style={styles.priceContainer}>
            <Text style={styles.price}>
              Rs. {vehicle.price}
            </Text>

            <Text style={styles.priceLabel}>
              Indicative Ex-Factory
            </Text>
          </View>

          <Pressable
            onPress={onViewDetails}
            style={styles.detailsButton}
          >
            <Text style={styles.detailsButtonText}>
              View Details
            </Text>
          </Pressable>
        </View>

        {vehicle.note ? (
          <Text style={styles.note}>{vehicle.note}</Text>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: C.surface,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 13,
    overflow: 'hidden',
    marginBottom: 11,
  },

  imageContainer: {
    width: '100%',
    aspectRatio: 1.78,
    backgroundColor: '#1B1B1B',
  },

  image: {
    width: '100%',
    height: '100%',
  },

  content: {
    paddingHorizontal: 9,
    paddingTop: 7,
    paddingBottom: 8,
  },

  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 5,
  },

  vehicleName: {
    flex: 1,
    color: C.white,
    fontSize: 13,
    fontWeight: '700',
  },

  bookmarkButton: {
    width: 29,
    height: 27,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 7,
    backgroundColor: '#1C1C1C',
  },

  specifications: {
    color: C.grey,
    fontSize: 9,
    marginTop: 2,
  },

  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 5,
    gap: 5,
  },

  priceContainer: {
    flex: 1,
  },

  price: {
    color: C.gold,
    fontSize: 11,
    fontWeight: '700',
  },

  priceLabel: {
    color: C.grey,
    fontSize: 8,
    marginTop: 1,
  },

  detailsButton: {
    backgroundColor: C.gold,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },

  detailsButtonText: {
    color: C.background,
    fontSize: 9,
    fontWeight: '700',
  },

  note: {
    color: C.gold,
    fontSize: 9,
    fontWeight: '600',
    marginTop: 4,
  },
});
