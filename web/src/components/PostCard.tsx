import { useState } from 'react';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useApp, type Post } from '../context/AppContext';
import { colors } from '../constants/theme';

type PostCardProps = {
  post: Post;
};

function initials(name: string) {
  return name
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
}

function relativeDate(value: string) {
  const minutes = Math.max(0, Math.floor((Date.now() - new Date(value).getTime()) / 60000));

  if (minutes < 1) return 'agora';
  if (minutes < 60) return `há ${minutes} min`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `há ${hours} h`;
  return new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short' }).format(new Date(value));
}

export function PostCard({ post }: PostCardProps) {
  const { user, ratePost, addComment } = useApp();
  const [comment, setComment] = useState('');
  const [notice, setNotice] = useState('');

  function handleRate(stars: number) {
    if (!user) {
      router.push('/perfil');
      return;
    }

    ratePost(post.id, stars);
  }

  function handleComment() {
    if (!user) {
      router.push('/perfil');
      return;
    }

    if (!comment.trim()) {
      setNotice('Escreva um comentário antes de enviar.');
      return;
    }

    addComment(post.id, comment);
    setComment('');
    setNotice('');
  }

  return (
    <View style={styles.card}>
      <View style={styles.authorRow}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{initials(post.authorName)}</Text>
        </View>
        <View style={styles.authorDetails}>
          <Text style={styles.authorName}>{post.authorName}</Text>
          <Text style={styles.date}>{relativeDate(post.createdAt)}</Text>
        </View>
        <Text style={styles.postMenu}>•••</Text>
      </View>

      <Text style={styles.content}>{post.content}</Text>

      <View style={styles.stats}>
        <Text style={styles.ratingSummary}>★ {post.averageRating.toFixed(1)} ({post.totalRatings})</Text>
        <Text style={styles.commentCount}>{post.comments.length} comentário(s)</Text>
      </View>

      <View style={styles.ratingRow}>
        {[1, 2, 3].map((stars) => (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Avaliar com ${stars} estrelas`}
            key={stars}
            onPress={() => handleRate(stars)}
            style={({ pressed }) => [styles.rateButton, pressed && styles.pressed]}
          >
            <Text style={styles.rateText}>{stars} ★</Text>
          </Pressable>
        ))}
      </View>

      {post.comments.length > 0 && (
        <View style={styles.comments}>
          {post.comments.map((item) => (
            <View key={item.id} style={styles.commentItem}>
              <Text style={styles.commentAuthor}>{item.author}</Text>
              <Text style={styles.commentText}>{item.content}</Text>
            </View>
          ))}
        </View>
      )}

      <View style={styles.commentForm}>
        <TextInput
          accessibilityLabel="Adicionar comentário"
          onChangeText={setComment}
          onSubmitEditing={handleComment}
          placeholder={user ? 'Adicionar comentário...' : 'Entre para comentar'}
          placeholderTextColor={colors.muted}
          returnKeyType="send"
          style={styles.commentInput}
          value={comment}
        />
        <Pressable
          accessibilityRole="button"
          onPress={handleComment}
          style={({ pressed }) => [styles.commentButton, pressed && styles.pressed]}
        >
          <Text style={styles.commentButtonText}>Enviar</Text>
        </Pressable>
      </View>
      {notice ? <Text style={styles.notice}>{notice}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderColor: colors.border,
    borderRadius: 18,
    borderWidth: 1,
    marginBottom: 14,
    padding: 17,
    shadowColor: colors.navy,
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 2,
  },
  authorRow: { alignItems: 'center', flexDirection: 'row', marginBottom: 14 },
  avatar: {
    alignItems: 'center',
    backgroundColor: colors.lightGreen,
    borderRadius: 22,
    height: 44,
    justifyContent: 'center',
    marginRight: 11,
    width: 44,
  },
  avatarText: { color: colors.navy, fontSize: 13, fontWeight: '800' },
  authorDetails: { flex: 1 },
  authorName: { color: colors.navy, fontSize: 14, fontWeight: '800' },
  date: { color: colors.red, fontSize: 12, marginTop: 3 },
  postMenu: { color: colors.muted, fontSize: 18, letterSpacing: 2 },
  content: { color: colors.navy, fontSize: 15, lineHeight: 23 },
  stats: {
    alignItems: 'center',
    borderTopColor: '#EEF2EF',
    borderTopWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
    paddingTop: 13,
  },
  ratingSummary: { color: colors.green, fontSize: 12, fontWeight: '800' },
  commentCount: { color: colors.muted, fontSize: 12 },
  ratingRow: { flexDirection: 'row', gap: 8, marginTop: 12 },
  rateButton: {
    backgroundColor: colors.paleYellow,
    borderRadius: 9,
    paddingHorizontal: 13,
    paddingVertical: 8,
  },
  rateText: { color: colors.navy, fontSize: 12, fontWeight: '800' },
  comments: { gap: 8, marginTop: 13 },
  commentItem: { backgroundColor: colors.paleGreen, borderRadius: 11, padding: 11 },
  commentAuthor: { color: colors.green, fontSize: 12, fontWeight: '800', marginBottom: 3 },
  commentText: { color: colors.navy, fontSize: 13, lineHeight: 19 },
  commentForm: { alignItems: 'center', flexDirection: 'row', gap: 8, marginTop: 13 },
  commentInput: {
    backgroundColor: '#FAFCFA',
    borderColor: colors.border,
    borderRadius: 11,
    borderWidth: 1,
    color: colors.navy,
    flex: 1,
    fontSize: 13,
    minHeight: 42,
    paddingHorizontal: 12,
  },
  commentButton: { backgroundColor: colors.navy, borderRadius: 10, paddingHorizontal: 13, paddingVertical: 12 },
  commentButtonText: { color: colors.white, fontSize: 12, fontWeight: '700' },
  notice: { color: colors.red, fontSize: 12, marginTop: 8 },
  pressed: { opacity: 0.75 },
});
