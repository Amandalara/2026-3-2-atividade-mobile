import { useState } from 'react';
import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors } from '../constants/theme';
import { useApp } from '../context/AppContext';

export default function ProfileScreen() {
  const { user, login, logout } = useApp();
  const [loginValue, setLoginValue] = useState('amanda');
  const [password, setPassword] = useState('1234');
  const [error, setError] = useState('');

  function handleLogin() {
    if (!login(loginValue, password)) {
      setError('Login ou senha inválidos.');
      return;
    }

    setError('');
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.eyebrow}>SUA CONTA</Text>
        <Text style={styles.title}>Perfil</Text>
        <Text style={styles.subtitle}>Acesse sua conta para publicar, comentar e avaliar.</Text>

        {user ? (
          <View style={styles.card}>
            <View style={styles.profileHeader}>
              <View style={styles.avatar}><Text style={styles.avatarText}>AD</Text></View>
              <View style={styles.profileDetails}>
                <Text style={styles.name}>{user.name}</Text>
                <Text style={styles.handle}>@{user.login}</Text>
              </View>
            </View>
            <View style={styles.divider} />
            <Text style={styles.memberLabel}>MEMBRO DA COMUNIDADE INFOWEB</Text>
            <Pressable onPress={logout} style={styles.logoutButton}>
              <Text style={styles.logoutText}>Sair da conta</Text>
            </Pressable>
          </View>
        ) : (
          <View style={styles.card}>
            <Text style={styles.formTitle}>Entrar no Diatinf X</Text>
            <Text style={styles.formCopy}>Use sua conta para participar das conversas.</Text>

            <Text style={styles.label}>Login</Text>
            <TextInput
              autoCapitalize="none"
              autoCorrect={false}
              onChangeText={setLoginValue}
              placeholder="Seu login"
              placeholderTextColor={colors.muted}
              style={styles.input}
              value={loginValue}
            />

            <Text style={styles.label}>Senha</Text>
            <TextInput
              onChangeText={setPassword}
              placeholder="Sua senha"
              placeholderTextColor={colors.muted}
              secureTextEntry
              style={styles.input}
              value={password}
            />

            {error ? <Text style={styles.error}>{error}</Text> : null}

            <Pressable
              accessibilityRole="button"
              onPress={handleLogin}
              style={({ pressed }) => [styles.loginButton, pressed && styles.pressed]}
            >
              <Text style={styles.loginButtonText}>Entrar</Text>
            </Pressable>
            <View style={styles.demoBox}>
              <Text style={styles.demoTitle}>Acesso para demonstração</Text>
              <Text style={styles.demoText}>Login: amanda  •  Senha: 1234</Text>
            </View>
          </View>
        )}

        <View style={styles.about}>
          <Text style={styles.aboutTitle}>diatinf x</Text>
          <Text style={styles.aboutText}>Um espaço para compartilhar ideias e acompanhar a comunidade Infoweb.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { backgroundColor: colors.background, flex: 1 },
  content: { alignSelf: 'center', maxWidth: 680, padding: 18, paddingBottom: 30, width: '100%' },
  eyebrow: { color: colors.green, fontSize: 10, fontWeight: '800', letterSpacing: 1.3, marginTop: 14 },
  title: { color: colors.navy, fontSize: 26, fontWeight: '900', marginTop: 7 },
  subtitle: { color: colors.muted, fontSize: 14, lineHeight: 21, marginBottom: 22, marginTop: 7 },
  card: {
    backgroundColor: colors.white,
    borderColor: colors.border,
    borderRadius: 18,
    borderWidth: 1,
    padding: 20,
  },
  profileHeader: { alignItems: 'center', flexDirection: 'row', gap: 13 },
  avatar: { alignItems: 'center', backgroundColor: colors.coral, borderRadius: 27, height: 54, justifyContent: 'center', width: 54 },
  avatarText: { color: colors.white, fontSize: 14, fontWeight: '900' },
  profileDetails: { flex: 1 },
  name: { color: colors.navy, fontSize: 16, fontWeight: '800' },
  handle: { color: colors.red, fontSize: 13, marginTop: 4 },
  divider: { backgroundColor: '#EEF2EF', height: 1, marginVertical: 18 },
  memberLabel: { color: colors.green, fontSize: 10, fontWeight: '800', letterSpacing: 1 },
  logoutButton: { alignItems: 'center', backgroundColor: colors.navy, borderRadius: 10, marginTop: 20, padding: 13 },
  logoutText: { color: colors.white, fontSize: 13, fontWeight: '800' },
  formTitle: { color: colors.navy, fontSize: 19, fontWeight: '900' },
  formCopy: { color: colors.muted, fontSize: 13, marginBottom: 20, marginTop: 6 },
  label: { color: colors.navy, fontSize: 13, fontWeight: '700', marginBottom: 7, marginTop: 12 },
  input: {
    backgroundColor: '#FAFCFA',
    borderColor: colors.border,
    borderRadius: 11,
    borderWidth: 1,
    color: colors.navy,
    fontSize: 14,
    minHeight: 46,
    paddingHorizontal: 13,
  },
  error: { color: colors.red, fontSize: 12, marginTop: 12 },
  loginButton: { alignItems: 'center', backgroundColor: colors.green, borderRadius: 11, marginTop: 20, padding: 13 },
  loginButtonText: { color: colors.white, fontSize: 14, fontWeight: '800' },
  pressed: { opacity: 0.76 },
  demoBox: { backgroundColor: colors.paleGreen, borderRadius: 11, marginTop: 17, padding: 12 },
  demoTitle: { color: colors.green, fontSize: 12, fontWeight: '800' },
  demoText: { color: colors.navy, fontSize: 12, marginTop: 5 },
  about: { alignItems: 'center', paddingHorizontal: 12, paddingVertical: 26 },
  aboutTitle: { color: colors.green, fontSize: 14, fontWeight: '900' },
  aboutText: { color: colors.muted, fontSize: 12, lineHeight: 18, marginTop: 5, textAlign: 'center' },
});
