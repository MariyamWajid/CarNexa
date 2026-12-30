
import { Text, StyleSheet, TextProps } from 'react-native';
import { colors } from '../../theme/colors';

type AppTextProps = TextProps & {
  color?: string;
  size?: number;
  weight?: 'normal' | 'medium' | 'semibold' | 'bold';
};

export default function AppText({
  children,
  color = colors.white,
  size = 16,
  weight = 'normal',
  style,
  ...rest
}: AppTextProps) {

  const fontWeight =
    weight === 'medium' ? '500' :
      weight === 'semibold' ? '600' :
        weight;

  return (
    <Text
      style={[
        styles.text,
        {
          color,
          fontSize: size,
          fontWeight,
        },
        style,
      ]}
      {...rest}
    >
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  text: {
    fontFamily: 'System',
  },
});
