import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export const colors = {
  background: '#F5F3EA',
  border: '#E2E3D8',
  muted: '#6D756B',
  primary: '#426B55',
  primaryDark: '#203B30',
  primaryLight: '#E7EDE4',
  accent: '#C16A4B',
  accentLight: '#F6E8DE',
  white: '#FFFEFA',
  input: '#F8F7F1',
  error: '#A13F34',
};

export function Screen({ children }) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.content}>{children}</View>
      </ScrollView>
    </SafeAreaView>
  );
}

export function BrandMark({ compact = false }) {
  return (
    <View
      accessible
      accessibilityLabel="Área do usuário"
      style={[styles.brandMark, compact && styles.brandMarkCompact]}
    >
      <View style={styles.brandStem} />
      <View style={[styles.brandLeaf, styles.brandLeafLeft]} />
      <View style={[styles.brandLeaf, styles.brandLeafRight]} />
    </View>
  );
}

export function PageHeader({ eyebrow, title, subtitle, align = 'left' }) {
  return (
    <View
      style={[
        styles.pageHeader,
        align === 'center' && styles.pageHeaderCentered,
      ]}
    >
      {eyebrow ? (
        <View
          style={[
            styles.eyebrowWrap,
            align === 'center' && styles.eyebrowWrapCentered,
          ]}
        >
          <View style={styles.eyebrowDot} />
          <Text style={styles.eyebrow}>{eyebrow}</Text>
        </View>
      ) : null}
      <Text
        style={[
          styles.title,
          align === 'center' && styles.centeredText,
        ]}
      >
        {title}
      </Text>
      {subtitle ? (
        <Text
          style={[
            styles.subtitle,
            align === 'center' && styles.centeredText,
          ]}
        >
          {subtitle}
        </Text>
      ) : null}
    </View>
  );
}

export function TextField({
  label,
  placeholder,
  secureTextEntry = false,
  keyboardType = 'default',
  autoCapitalize = 'sentences',
  value,
  onChangeText,
}) {
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor="#9A9D91"
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        value={value}
        onChangeText={onChangeText}
      />
    </View>
  );
}

export function ActionButton({
  label,
  onPress,
  secondary = false,
  disabled = false,
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        secondary ? styles.secondaryButton : styles.primaryButton,
        (pressed || disabled) && styles.pressedButton,
      ]}
    >
      <Text
        style={[
          styles.buttonText,
          secondary && styles.secondaryButtonText,
        ]}
      >
        {label}
      </Text>
      {!secondary ? <Text style={styles.buttonArrow}>→</Text> : null}
    </Pressable>
  );
}

export function LinkButton({ label, onPress }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} hitSlop={8}>
      <Text style={styles.link}>{label}</Text>
    </Pressable>
  );
}

export function FeedbackMessage({ message }) {
  if (!message) return null;

  return (
    <Text accessibilityRole="alert" style={styles.feedback}>
      {message}
    </Text>
  );
}

export function Surface({ children, style }) {
  return <View style={[styles.surface, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingVertical: 28,
  },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    alignSelf: 'center',
    width: '100%',
    maxWidth: 480,
  },
  brandMark: {
    alignItems: 'center',
    backgroundColor: colors.primaryDark,
    borderRadius: 22,
    height: 68,
    justifyContent: 'center',
    marginBottom: 24,
    position: 'relative',
    width: 68,
  },
  brandMarkCompact: {
    marginBottom: 0,
  },
  brandStem: {
    backgroundColor: '#B9CCB4',
    borderRadius: 2,
    height: 24,
    left: 33,
    position: 'absolute',
    top: 31,
    width: 2,
  },
  brandLeaf: {
    backgroundColor: '#D5E1CE',
    borderRadius: 12,
    height: 12,
    position: 'absolute',
    top: 20,
    width: 19,
  },
  brandLeafLeft: {
    left: 17,
    transform: [{ rotate: '-35deg' }],
  },
  brandLeafRight: {
    right: 17,
    transform: [{ rotate: '35deg' }],
  },
  pageHeader: {
    marginBottom: 26,
  },
  pageHeaderCentered: {
    alignItems: 'center',
  },
  eyebrowWrap: {
    alignItems: 'center',
    flexDirection: 'row',
    marginBottom: 10,
  },
  eyebrowWrapCentered: {
    justifyContent: 'center',
  },
  eyebrowDot: {
    backgroundColor: colors.accent,
    borderRadius: 3,
    height: 6,
    marginRight: 8,
    width: 6,
  },
  eyebrow: {
    color: colors.primary,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.6,
    textTransform: 'uppercase',
  },
  title: {
    color: colors.primaryDark,
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: -0.8,
    textAlign: 'left',
    width: '100%',
  },
  centeredText: {
    textAlign: 'center',
  },
  subtitle: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 23,
    marginTop: 9,
    textAlign: 'left',
    width: '100%',
  },
  surface: {
    backgroundColor: colors.white,
    borderColor: colors.border,
    borderRadius: 22,
    borderWidth: 1,
    padding: 22,
    shadowColor: colors.primaryDark,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.06,
    shadowRadius: 18,
    elevation: 2,
  },
  field: {
    marginBottom: 18,
  },
  fieldLabel: {
    color: colors.primaryDark,
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.2,
    marginBottom: 8,
  },
  input: {
    backgroundColor: colors.input,
    borderColor: colors.border,
    borderRadius: 13,
    borderWidth: 1,
    color: colors.primaryDark,
    fontSize: 16,
    minHeight: 52,
    paddingHorizontal: 15,
  },
  button: {
    alignItems: 'center',
    borderRadius: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    minHeight: 54,
    paddingHorizontal: 18,
  },
  primaryButton: {
    backgroundColor: colors.primaryDark,
  },
  secondaryButton: {
    backgroundColor: colors.white,
    borderColor: colors.border,
    borderWidth: 1,
  },
  pressedButton: {
    opacity: 0.78,
  },
  buttonText: {
    color: colors.white,
    fontSize: 15,
    fontWeight: '700',
  },
  buttonArrow: {
    color: '#D5E1CE',
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 9,
  },
  secondaryButtonText: {
    color: colors.primaryDark,
  },
  link: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: '700',
    lineHeight: 21,
    textAlign: 'center',
  },
  feedback: {
    backgroundColor: colors.accentLight,
    borderRadius: 12,
    color: colors.error,
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 16,
    overflow: 'hidden',
    padding: 12,
    textAlign: 'center',
  },
});
