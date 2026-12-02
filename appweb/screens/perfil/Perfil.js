import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { auth } from '../../firebase/firebase';
import {
  getFirebaseErrorMessage,
  getUserProfile,
} from '../../firebase/users';
import {
  ActionButton,
  colors,
  FeedbackMessage,
  PageHeader,
  Screen,
  Surface,
} from '../shared';

export default function Perfil({ navigation }) {
  const user = auth.currentUser;
  const [profile, setProfile] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    let active = true;

    getUserProfile(user)
      .then((result) => {
        if (active) setProfile(result);
      })
      .catch((error) => {
        if (active) setErrorMessage(getFirebaseErrorMessage(error));
      });

    return () => {
      active = false;
    };
  }, [user]);

  return (
    <Screen>
      <PageHeader
        eyebrow="Minha conta"
        title="Meu perfil"
        subtitle="Confira as informações do seu cadastro."
      />

      <Surface style={styles.profileCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {profile?.name?.charAt(0)?.toUpperCase() || 'U'}
          </Text>
        </View>
        {profile ? (
          <>
            <Text style={styles.name}>
              {profile.name || 'Usuário'}
            </Text>
            <Text style={styles.email}>
              {profile.email}
            </Text>
          </>
        ) : (
          <ActivityIndicator color={colors.primary} />
        )}
        <FeedbackMessage message={errorMessage} />
      </Surface>

      <View style={styles.actions}>
        <ActionButton
          label="Editar informações"
          onPress={() => navigation.navigate('Editar')}
        />
        <ActionButton
          label="Voltar ao início"
          secondary
          onPress={() => navigation.navigate('Home')}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  profileCard: {
    alignItems: 'center',
    marginBottom: 20,
  },
  avatar: {
    alignItems: 'center',
    backgroundColor: colors.primaryLight,
    borderColor: colors.border,
    borderRadius: 40,
    borderWidth: 1,
    height: 80,
    justifyContent: 'center',
    marginBottom: 16,
    width: 80,
  },
  avatarText: {
    color: colors.primary,
    fontSize: 30,
    fontWeight: '800',
  },
  name: {
    color: colors.primaryDark,
    fontSize: 20,
    fontWeight: '800',
    textAlign: 'center',
  },
  email: {
    color: colors.muted,
    fontSize: 14,
    marginTop: 6,
    textAlign: 'center',
  },
  actions: {
    gap: 12,
  },
});
