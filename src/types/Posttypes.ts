export interface User {
  name: string;
  designation?: string; // optional, can be used for upvotes or comments
  username?: string;    // only needed for post owner
  profilePhoto?: string; // only needed for post owner
}

export interface CommentReply {
  user: User;
  text: string;
}

export interface Comment {
  user: User;
  text: string;
  upvotes: number;         // likes on the comment
  replies: CommentReply[]; // array of replies
}

export interface Post {
  id: string;
  tab: number;
  user: User & { username: string; profilePhoto: string }; // post owner
  date: string;
  postDescription: string;
  images: string[];

  upvotesCount: number; // total upvotes
  upvotes: User[];      // array of users who liked the post

  commentsCount: number; // total number of comments
  comments: Comment[];   // array of comment details

  reposts: number; // total reposts
}
