import { StyleSheet, Text, View } from 'react-native';
import {
  ActionButton,
  BrandMark,
  colors,
  PageHeader,
  Screen,
  Surface,
} from '../shared';

export default function Sobre({ navigation }) {
  return (
    <Screen>
      <PageHeader
        eyebrow="Informações"
        title="Sobre"
        subtitle="Conheça o aplicativo."
      />

      <Surface style={{ marginBottom: 20 }}>
        <View style={styles.brandRow}>
          <BrandMark compact />
          <View style={styles.brandCopy}>
            <Text style={styles.cardEyebrow}>FEITO PARA VOCÊ</Text>
            <Text style={styles.cardTitle}>Área do usuário</Text>
          </View>
        </View>
        <View style={styles.divider} />
        <Text style={styles.description}>
          Um espaço para acessar seu perfil e gerenciar suas informações de
          cadastro com simplicidade.
        </Text>
      </Surface>

      <ActionButton
        label="Voltar ao início"
        onPress={() => navigation.navigate('Home')}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  brandRow: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  brandCopy: {
    flex: 1,
    marginLeft: 16,
  },
  cardEyebrow: {
    color: colors.primary,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.2,
    marginBottom: 5,
  },
  cardTitle: {
    color: colors.primaryDark,
    fontSize: 18,
    fontWeight: '800',
  },
  divider: {
    backgroundColor: colors.border,
    height: 1,
    marginVertical: 18,
  },
  description: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 23,
  },
});
