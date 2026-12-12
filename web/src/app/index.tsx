import { useMemo, useState } from 'react';
import { router } from 'expo-router';
import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { PostCard } from '../components/PostCard';
import { colors } from '../constants/theme';
import { useApp } from '../context/AppContext';

const studentName = 'Amanda Lara Duarte da Costa';

export default function FeedScreen() {
  const { user, posts, createPost } = useApp();
  const [search, setSearch] = useState('');
  const [draft, setDraft] = useState('');
  const [notice, setNotice] = useState('');

  const filteredPosts = useMemo(() => {
    const term = search.trim().toLocaleLowerCase('pt-BR');
    if (!term) return posts;

    return posts.filter((post) => (
      post.content.toLocaleLowerCase('pt-BR').includes(term)
      || post.authorName.toLocaleLowerCase('pt-BR').includes(term)
    ));
  }, [posts, search]);

  function handlePublish() {
    if (!user) {
      router.push('/perfil');
      return;
    }

    if (!draft.trim()) {
      setNotice('Escreva algo antes de publicar.');
      return;
    }

    createPost(draft);
    setDraft('');
    setNotice('Publicação enviada para o feed!');
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.topBar}>
          <View style={styles.brand}>
            <View style={styles.brandMark}><Text style={styles.brandMarkText}>dx</Text></View>
            <View>
              <Text style={styles.brandName}>diatinf x</Text>
              <Text style={styles.brandCaption}>COMUNIDADE INFOWEB</Text>
            </View>
          </View>
          <Pressable accessibilityRole="button" onPress={() => router.push('/perfil')} style={styles.topAvatar}>
            <Text style={styles.topAvatarText}>{user ? 'AD' : 'A'}</Text>
          </Pressable>
        </View>

        <View style={styles.welcomeCard}>
          <Text style={styles.eyebrow}>BEM-VINDA À COMUNIDADE</Text>
          <Text style={styles.welcomeTitle}>Olá, {studentName}!</Text>
          <Text style={styles.welcomeCopy}>
            Conecte-se, compartilhe ideias e acompanhe o que a turma está falando.
          </Text>
          <View style={styles.welcomeAccent} />
        </View>

        <View style={styles.sectionHeading}>
          <Text style={styles.sectionTitle}>O que está acontecendo?</Text>
          <Text style={styles.sectionSubtitle}>Acompanhe as conversas da comunidade.</Text>
        </View>

        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>⌕</Text>
          <TextInput
            accessibilityLabel="Pesquisar publicações"
            onChangeText={setSearch}
            placeholder="Pesquisar publicações..."
            placeholderTextColor={colors.muted}
            style={styles.searchInput}
            value={search}
          />
          {search.length > 0 && (
            <Pressable accessibilityRole="button" onPress={() => setSearch('')}>
              <Text style={styles.clearSearch}>Limpar</Text>
            </Pressable>
          )}
        </View>

        <View style={styles.composer}>
          <View style={styles.composerHeader}>
            <View style={styles.composerAvatar}><Text style={styles.composerAvatarText}>{user ? 'AD' : 'dx'}</Text></View>
            <Text style={styles.composerTitle}>{user ? `Compartilhe, ${user.name.split(' ')[0]}!` : 'Participe da conversa'}</Text>
          </View>
          <TextInput
            accessibilityLabel="Escreva uma publicação"
            editable={Boolean(user)}
            multiline
            onChangeText={setDraft}
            placeholder={user ? 'O que você quer compartilhar?' : 'Entre no seu perfil para publicar'}
            placeholderTextColor={colors.muted}
            style={[styles.composerInput, !user && styles.disabledInput]}
            value={draft}
          />
          <View style={styles.composerFooter}>
            <Text style={styles.composerHint}>{user ? 'Somente texto • comunidade Infoweb' : 'Entre para criar uma publicação'}</Text>
            <Pressable
              accessibilityRole="button"
              onPress={handlePublish}
              style={({ pressed }) => [styles.publishButton, pressed && styles.pressed]}
            >
              <Text style={styles.publishButtonText}>{user ? 'Publicar' : 'Entrar'}</Text>
            </Pressable>
          </View>
          {notice ? <Text style={styles.notice}>{notice}</Text> : null}
        </View>

        <View style={styles.feedHeader}>
          <Text style={styles.feedTitle}>Feed da comunidade</Text>
          <Text style={styles.feedCount}>{filteredPosts.length} publicações</Text>
        </View>

        {filteredPosts.map((post) => <PostCard key={post.id} post={post} />)}
        {filteredPosts.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>Nenhuma publicação encontrada</Text>
            <Text style={styles.emptyCopy}>Tente pesquisar por outro nome ou assunto.</Text>
          </View>
        )}

        <Text style={styles.footer}>diatinf x  •  feito pela comunidade</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { backgroundColor: colors.background, flex: 1 },
  content: { alignSelf: 'center', maxWidth: 680, paddingBottom: 28, paddingHorizontal: 16, width: '100%' },
  topBar: {
    alignItems: 'center',
    backgroundColor: colors.green,
    borderRadius: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
    paddingHorizontal: 16,
    paddingVertical: 13,
  },
  brand: { alignItems: 'center', flexDirection: 'row', gap: 10 },
  brandMark: {
    alignItems: 'center',
    backgroundColor: colors.lightGreen,
    borderRadius: 11,
    height: 39,
    justifyContent: 'center',
    width: 39,
  },
  brandMarkText: { color: colors.green, fontSize: 15, fontWeight: '900' },
  brandName: { color: colors.white, fontSize: 18, fontWeight: '800' },
  brandCaption: { color: '#D5F0DC', fontSize: 9, fontWeight: '700', letterSpacing: 1.1, marginTop: 2 },
  topAvatar: {
    alignItems: 'center',
    borderColor: colors.lightGreen,
    borderRadius: 20,
    borderWidth: 2,
    height: 39,
    justifyContent: 'center',
    width: 39,
  },
  topAvatarText: { color: colors.white, fontSize: 12, fontWeight: '800' },
  welcomeCard: {
    backgroundColor: colors.paleGreen,
    borderLeftColor: colors.green,
    borderLeftWidth: 5,
    borderRadius: 15,
    marginTop: 18,
    overflow: 'hidden',
    padding: 19,
  },
  eyebrow: { color: colors.green, fontSize: 10, fontWeight: '800', letterSpacing: 1.3 },
  welcomeTitle: { color: colors.navy, fontSize: 24, fontWeight: '900', lineHeight: 31, marginTop: 9 },
  welcomeCopy: { color: colors.navy, fontSize: 14, lineHeight: 21, marginTop: 8, maxWidth: 500 },
  welcomeAccent: { backgroundColor: colors.lightGreen, borderRadius: 4, height: 5, marginTop: 15, width: 42 },
  sectionHeading: { marginBottom: 12, marginTop: 24 },
  sectionTitle: { color: colors.navy, fontSize: 19, fontWeight: '900' },
  sectionSubtitle: { color: colors.muted, fontSize: 13, marginTop: 4 },
  searchBox: {
    alignItems: 'center',
    backgroundColor: colors.white,
    borderColor: colors.border,
    borderRadius: 13,
    borderWidth: 1,
    flexDirection: 'row',
    minHeight: 48,
    paddingHorizontal: 12,
  },
  searchIcon: { color: colors.green, fontSize: 24, marginRight: 8 },
  searchInput: { color: colors.navy, flex: 1, fontSize: 14, paddingVertical: 10 },
  clearSearch: { color: colors.green, fontSize: 12, fontWeight: '700', padding: 5 },
  composer: {
    backgroundColor: colors.white,
    borderColor: colors.border,
    borderRadius: 17,
    borderWidth: 1,
    marginTop: 14,
    padding: 15,
  },
  composerHeader: { alignItems: 'center', flexDirection: 'row', gap: 10 },
  composerAvatar: {
    alignItems: 'center',
    backgroundColor: colors.navy,
    borderRadius: 18,
    height: 36,
    justifyContent: 'center',
    width: 36,
  },
  composerAvatarText: { color: colors.white, fontSize: 11, fontWeight: '800' },
  composerTitle: { color: colors.navy, fontSize: 14, fontWeight: '800' },
  composerInput: {
    color: colors.navy,
    fontSize: 14,
    lineHeight: 20,
    minHeight: 62,
    paddingHorizontal: 3,
    paddingTop: 13,
    textAlignVertical: 'top',
  },
  disabledInput: { opacity: 0.7 },
  composerFooter: {
    alignItems: 'center',
    borderTopColor: '#EEF2EF',
    borderTopWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 11,
  },
  composerHint: { color: colors.muted, flex: 1, fontSize: 10, paddingRight: 8 },
  publishButton: { backgroundColor: colors.green, borderRadius: 10, paddingHorizontal: 15, paddingVertical: 10 },
  publishButtonText: { color: colors.white, fontSize: 12, fontWeight: '800' },
  pressed: { opacity: 0.76 },
  notice: { color: colors.green, fontSize: 12, marginTop: 9 },
  feedHeader: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12, marginTop: 23 },
  feedTitle: { color: colors.navy, fontSize: 17, fontWeight: '900' },
  feedCount: { color: colors.green, fontSize: 11, fontWeight: '700' },
  emptyState: { alignItems: 'center', backgroundColor: colors.white, borderRadius: 15, padding: 24 },
  emptyTitle: { color: colors.navy, fontSize: 15, fontWeight: '800' },
  emptyCopy: { color: colors.muted, fontSize: 13, marginTop: 6, textAlign: 'center' },
  footer: { color: colors.green, fontSize: 11, paddingVertical: 20, textAlign: 'center' },
});
