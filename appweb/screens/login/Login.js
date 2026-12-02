import { useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import {
  ActionButton,
  BrandMark,
  colors,
  FeedbackMessage,
  LinkButton,
  PageHeader,
  Screen,
  Surface,
  TextField,
} from '../shared';
import { getFirebaseErrorMessage, signIn } from '../../firebase/users';

export default function Login({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSignIn() {
    setErrorMessage('');
    setSubmitting(true);

    try {
      await signIn(email, password);
    } catch (error) {
      setErrorMessage(getFirebaseErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Screen>
      <View style={styles.hero}>
        <BrandMark />
        <PageHeader
          eyebrow="Área do usuário"
          title="Bem-vindo"
          subtitle="Entre para acessar sua conta."
          align="center"
        />
      </View>

      <Surface>
        <TextField
          label="E-mail"
          placeholder="voce@email.com"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />
        <TextField
          label="Senha"
          placeholder="Digite sua senha"
          secureTextEntry
          autoCapitalize="none"
          value={password}
          onChangeText={setPassword}
        />
        <FeedbackMessage message={errorMessage} />
        <ActionButton
          label={submitting ? 'Entrando...' : 'Entrar'}
          onPress={handleSignIn}
          disabled={submitting}
        />
        {submitting ? (
          <ActivityIndicator
            color={colors.primary}
            style={styles.spinner}
          />
        ) : null}
        <View style={styles.linkWrap}>
          <LinkButton
            label="Ainda não tem conta? Cadastre-se"
            onPress={() => navigation.navigate('Cadastro')}
          />
        </View>
      </Surface>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    alignItems: 'center',
    marginBottom: 2,
  },
  spinner: {
    marginTop: 14,
  },
  linkWrap: {
    marginTop: 22,
  },
});
