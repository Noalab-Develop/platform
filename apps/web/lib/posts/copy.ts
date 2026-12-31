import type { Locale } from "@/locales";

const pt = {
  post: {
    like: "Curtir",
    liked: "Curtido",
    likeFailed: "Não foi possível registrar a curtida. Tente de novo mais tarde.",
    share: "Compartilhar",
    shareOn: "Compartilhar no",
    copyLink: "Copiar link",
    copied: "Link copiado",
    comments: "Comentários",
    empty: "Nenhum comentário ainda. Seja a primeira pessoa a comentar.",
    author: "autor",
    name: "Nome ou apelido",
    text: "Comentário",
    send: "Enviar comentário",
    sending: "Enviando...",
    privacy: "O nome e o comentário ficam públicos depois de aprovados. Não pedimos e-mail nem guardamos o seu IP com o comentário. Para apagar um comentário seu, escreva para",
    pending: "Comentário recebido. Ele aparece aqui depois de aprovado.",
    published: "Comentário publicado.",
    errors: {
      invalid: "Confira o nome e o comentário e tente de novo.",
      limit: "Muitos envios em pouco tempo. Tente de novo em uma hora.",
      unavailable: "Não foi possível enviar agora. Tente de novo mais tarde.",
    },
  },
  moderation: {
    title: "Comentários",
    pending: "Aguardando aprovação",
    published: "Publicados",
    nonePending: "Nenhum comentário aguardando aprovação.",
    approve: "Aprovar",
    remove: "Apagar",
    unavailable: "Não foi possível ler os comentários.",
  },
};

export type PostCopy = typeof pt.post;

export const postsCopy: Record<Locale, typeof pt> = {
  pt,
  en: {
    post: {
      like: "Like",
      liked: "Liked",
      likeFailed: "Your like could not be saved. Try again later.",
      share: "Share",
      shareOn: "Share on",
      copyLink: "Copy link",
      copied: "Link copied",
      comments: "Comments",
      empty: "No comments yet. Be the first to comment.",
      author: "author",
      name: "Name or nickname",
      text: "Comment",
      send: "Send comment",
      sending: "Sending...",
      privacy: "Your name and comment become public once approved. We don't ask for your email or store your IP with the comment. To have a comment of yours deleted, write to",
      pending: "Comment received. It will show up here once approved.",
      published: "Comment published.",
      errors: {
        invalid: "Check your name and comment and try again.",
        limit: "Too many submissions in a short time. Try again in an hour.",
        unavailable: "Could not send it right now. Try again later.",
      },
    },
    moderation: {
      title: "Comments",
      pending: "Awaiting approval",
      published: "Published",
      nonePending: "No comments awaiting approval.",
      approve: "Approve",
      remove: "Delete",
      unavailable: "Could not read the comments.",
    },
  },
};
