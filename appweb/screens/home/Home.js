import { useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { auth } from '../../firebase/firebase';
import {
  getFirebaseErrorMessage,
  signOutUser,
} from '../../firebase/users';
import {
  ActionButton,
  colors,
  FeedbackMessage,
  PageHeader,
  Screen,
  Surface,
} from '../shared';

export default function Home({ navigation }) {
  const [errorMessage, setErrorMessage] = useState('');
  const [signingOut, setSigningOut] = useState(false);
  const userName = auth.currentUser?.displayName || 'Usuário';

  async function handleSignOut() {
    setErrorMessage('');
    setSigningOut(true);

    try {
      await signOutUser();
    } catch (error) {
      setErrorMessage(getFirebaseErrorMessage(error));
      setSigningOut(false);
    }
  }

  return (
    <Screen>
      <PageHeader
        eyebrow="Painel"
        title={`Olá, ${userName}`}
        subtitle="Gerencie seus dados e acesse as opções da sua conta."
      />

      <Surface style={styles.accountCard}>
        <View style={styles.statusRow}>
          <View style={styles.statusDot} />
          <Text style={styles.statusLabel}>CONTA CONECTADA</Text>
        </View>
        <Text style={styles.email}>
          {auth.currentUser?.email}
        </Text>
        <View style={styles.divider} />
        <Text style={styles.cardTitle}>Tudo em um só lugar.</Text>
        <Text style={styles.cardSubtitle}>
          Acesse seu perfil e gerencie seus dados.
        </Text>
      </Surface>

      <View style={styles.actions}>
        <ActionButton
          label="Meu perfil"
          onPress={() => navigation.navigate('Perfil')}
        />
        <ActionButton
          label="Sobre o aplicativo"
          secondary
          onPress={() => navigation.navigate('Sobre')}
        />
        <FeedbackMessage message={errorMessage} />
        <ActionButton
          label={signingOut ? 'Saindo...' : 'Sair'}
          secondary
          disabled={signingOut}
          onPress={handleSignOut}
        />
        {signingOut ? (
          <ActivityIndicator color={colors.primary} />
        ) : null}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  accountCard: {
    marginBottom: 20,
  },
  statusRow: {
    alignItems: 'center',
    flexDirection: 'row',
    marginBottom: 12,
  },
  statusDot: {
    backgroundColor: colors.primary,
    borderRadius: 4,
    height: 7,
    marginRight: 8,
    width: 7,
  },
  statusLabel: {
    color: colors.primary,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.2,
  },
  email: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 20,
  },
  divider: {
    backgroundColor: colors.border,
    height: 1,
    marginVertical: 18,
  },
  cardTitle: {
    color: colors.primaryDark,
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  cardSubtitle: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 21,
    marginTop: 6,
  },
  actions: {
    gap: 12,
  },
});
