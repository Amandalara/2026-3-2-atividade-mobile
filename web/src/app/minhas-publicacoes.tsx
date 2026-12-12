import { router } from 'expo-router';
import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { PostCard } from '../components/PostCard';
import { colors } from '../constants/theme';
import { useApp } from '../context/AppContext';

export default function MyPostsScreen() {
  const { user, posts } = useApp();
  const myPosts = user ? posts.filter((post) => post.authorId === user.id) : [];

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.eyebrow}>SEU ESPAÇO</Text>
        <Text style={styles.title}>Minhas publicações</Text>
        <Text style={styles.subtitle}>Veja tudo o que você compartilhou com a comunidade.</Text>

        {!user ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>Entre para continuar</Text>
            <Text style={styles.emptyCopy}>Faça login para ver suas publicações e participar da comunidade.</Text>
            <Pressable onPress={() => router.push('/perfil')} style={styles.button}>
              <Text style={styles.buttonText}>Ir para o perfil</Text>
            </Pressable>
          </View>
        ) : myPosts.length > 0 ? (
          myPosts.map((post) => <PostCard key={post.id} post={post} />)
        ) : (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>Ainda não há publicações</Text>
            <Text style={styles.emptyCopy}>Compartilhe uma ideia no feed para começar.</Text>
            <Pressable onPress={() => router.push('/')} style={styles.button}>
              <Text style={styles.buttonText}>Criar publicação</Text>
            </Pressable>
          </View>
        )}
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
  emptyCard: { alignItems: 'center', backgroundColor: colors.white, borderRadius: 18, padding: 24 },
  emptyTitle: { color: colors.navy, fontSize: 17, fontWeight: '800' },
  emptyCopy: { color: colors.muted, fontSize: 13, lineHeight: 20, marginTop: 7, textAlign: 'center' },
  button: { backgroundColor: colors.green, borderRadius: 10, marginTop: 17, paddingHorizontal: 16, paddingVertical: 11 },
  buttonText: { color: colors.white, fontSize: 13, fontWeight: '800' },
});
