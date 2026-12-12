import { createContext, useContext, useMemo, useState, type PropsWithChildren } from 'react';

export type Comment = {
  id: string;
  author: string;
  content: string;
};

export type Post = {
  id: string;
  authorId: string;
  authorName: string;
  authorLogin: string;
  content: string;
  createdAt: string;
  averageRating: number;
  totalRatings: number;
  comments: Comment[];
};

export type User = {
  id: string;
  name: string;
  login: string;
};

type AppContextValue = {
  user: User | null;
  posts: Post[];
  login: (login: string, password: string) => boolean;
  logout: () => void;
  createPost: (content: string) => void;
  ratePost: (postId: string, stars: number) => void;
  addComment: (postId: string, content: string) => void;
};

const demoPosts: Post[] = [
  {
    id: 'post-1',
    authorId: '2',
    authorName: 'Ana Clara',
    authorLogin: 'anaclara',
    content: 'Alguém tem dicas para organizar as tarefas do projeto integrador? Estou começando a planejar o nosso.',
    createdAt: new Date(Date.now() - 1000 * 60 * 28).toISOString(),
    averageRating: 2.5,
    totalRatings: 4,
    comments: [
      { id: 'comment-1', author: 'Lucas Mendes', content: 'A gente usa um quadro Kanban. Ajudou bastante!' },
    ],
  },
  {
    id: 'post-2',
    authorId: '3',
    authorName: 'Lucas Mendes',
    authorLogin: 'lucas',
    content: 'Projeto integrador entregue! Foi desafiador, mas trabalhar em equipe fez toda a diferença. 🚀',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    averageRating: 3,
    totalRatings: 7,
    comments: [],
  },
  {
    id: 'post-3',
    authorId: '4',
    authorName: 'Beatriz Souza',
    authorLogin: 'bia',
    content: 'Dica: não esqueçam de testar a aplicação em telas pequenas antes de entregar. O mobile first salva! 📱',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    averageRating: 2,
    totalRatings: 3,
    comments: [],
  },
];

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<User | null>(null);
  const [posts, setPosts] = useState(demoPosts);

  const value = useMemo<AppContextValue>(() => ({
    user,
    posts,
    login: (loginValue, password) => {
      if (loginValue.trim().toLowerCase() !== 'amanda' || password !== '1234') {
        return false;
      }

      setUser({ id: '1', name: 'Amanda Lara Duarte da Costa', login: 'amanda' });
      return true;
    },
    logout: () => setUser(null),
    createPost: (content) => {
      if (!user || !content.trim()) {
        return;
      }

      setPosts((current) => [{
        id: `post-${Date.now()}`,
        authorId: user.id,
        authorName: user.name,
        authorLogin: user.login,
        content: content.trim(),
        createdAt: new Date().toISOString(),
        averageRating: 0,
        totalRatings: 0,
        comments: [],
      }, ...current]);
    },
    ratePost: (postId, stars) => {
      setPosts((current) => current.map((post) => {
        if (post.id !== postId) {
          return post;
        }

        const totalRatings = post.totalRatings + 1;
        const averageRating = (post.averageRating * post.totalRatings + stars) / totalRatings;
        return { ...post, averageRating, totalRatings };
      }));
    },
    addComment: (postId, content) => {
      if (!user || !content.trim()) {
        return;
      }

      setPosts((current) => current.map((post) => (
        post.id === postId
          ? {
              ...post,
              comments: [...post.comments, {
                id: `comment-${Date.now()}`,
                author: user.name,
                content: content.trim(),
              }],
            }
          : post
      )));
    },
  }), [posts, user]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error('useApp deve ser usado dentro de AppProvider.');
  }

  return context;
}
