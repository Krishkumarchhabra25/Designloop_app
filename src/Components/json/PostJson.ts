import { Post } from "../../types/Posttypes";

export const posts: Post[] = [
  {
    id: '1',
    tab: 0,
    user: {
      name: 'Krish Kumar',
      username: 'krishk',
      profilePhoto: 'https://i.pravatar.cc/150?img=1',
    },
    date: '12h ago',
    postDescription: `CRED — More Than Just an App, It’s a Culture.
What makes CRED different isn't just its sleek interface or smooth animations — it's the thought behind the product.
It’s built on a simple yet bold idea: rewarding financial discipline.
In a world where paying late is often ignored, CRED flips the script — celebrating those who pay their credit card bills on time, manage money responsibly, and live with intention.
It’s about trust, exclusivity, and elegance in every interaction.
From motion design to micro-interactions, everything reflects calm, class, and control — because the user is not everyone — it’s someone who values doing things right.
And that’s a rare design philosophy — to build for the responsible, not for the masses.`,
    images: [
      'https://picsum.photos/400/300?random=1',
      'https://picsum.photos/400/300?random=2',
    ],
    upvotesCount: 120, // total upvotes
    upvotes: [
      { name: 'Anita Sharma', designation: 'Product Designer' },
      { name: 'Rahul Verma', designation: 'React Native Dev' },
      { name: 'Sneha Kapoor', designation: 'UI/UX Designer' },
       { name: 'Sneha Kapoor', designation: 'UI/UX Designer' },
        { name: 'Sneha Kapoor', designation: 'UI/UX Designer' },
         { name: 'Sneha Kapoor', designation: 'UI/UX Designer' },
          { name: 'Sneha Kapoor', designation: 'UI/UX Designer' },
           { name: 'Sneha Kapoor', designation: 'UI/UX Designer' },
            { name: 'Sneha Kapoor', designation: 'UI/UX Designer' },


    ],
    commentsCount: 2, // total comments
    comments: [
      {
        user: { name: 'Anita Sharma', designation: 'Product Designer' },
        text: 'This app is really inspiring!',
        upvotes: 12, // likes on comment
        replies: [
          { user: { name: 'Krish Kumar', designation: 'Developer' }, text: 'Totally agree!' },
        ],
      },
      {
        user: { name: 'Rahul Verma', designation: 'React Native Dev' },
        text: 'Love the micro-interactions!',
        upvotes: 8,
        replies: [],
      },
    ],
    reposts: 10,
  },
  {
    id: '2',
    tab: 0,
    user: {
      name: 'Anita Sharma',
      username: 'anitash',
      profilePhoto: 'https://i.pravatar.cc/150?img=3',
    },
    date: '5h ago',
    postDescription: `Just finished reading an amazing book on design thinking! The concepts are revolutionary for problem-solving in everyday life. Highly recommend to all creative minds out there.`,
    images: [
      'https://picsum.photos/400/300?random=3',
    ],
    upvotesCount: 2,
    upvotes: [
      { name: 'Krish Kumar', designation: 'Developer' },
      { name: 'Sneha Kapoor', designation: 'UI/UX Designer' },
    ],
    commentsCount: 1,
    comments: [
      {
        user: { name: 'Krish Kumar', designation: 'Developer' },
        text: 'Which book was it? Sounds interesting!',
        upvotes: 5,
        replies: [
          { user: { name: 'Anita Sharma', designation: 'Product Designer' }, text: '“Creative Confidence” by Tom Kelley.' },
        ],
      },
    ],
    reposts: 5,
  },
  {
    id: '3',
    tab: 0,
    user: {
      name: 'Rahul Verma',
      username: 'rahulv',
      profilePhoto: 'https://i.pravatar.cc/150?img=5',
    },
    date: '2d ago',
    postDescription: `Exploring the new features in React Native 0.72! The improvements in performance and development workflow are really impressive. Can't wait to integrate them into my projects.`,
    images: [
      'https://picsum.photos/400/300?random=4',
      'https://picsum.photos/400/300?random=5',
    ],
    upvotesCount: 2,
    upvotes: [
      { name: 'Krish Kumar', designation: 'Developer' },
      { name: 'Anita Sharma', designation: 'Product Designer' },
    ],
    commentsCount: 1,
    comments: [
      {
        user: { name: 'Sneha Kapoor', designation: 'UI/UX Designer' },
        text: 'React Native keeps getting better!',
        upvotes: 7,
        replies: [],
      },
    ],
    reposts: 15,
  },
  {
    id: '4',
    tab: 0,
    user: {
      name: 'Sneha Kapoor',
      username: 'snehak',
      profilePhoto: 'https://i.pravatar.cc/150?img=7',
    },
    date: '1d ago',
    postDescription: `Morning routine is the key to a productive day. Meditation, exercise, and journaling — these three simple habits have transformed my mornings and energy levels.`,
    images: [
      'https://picsum.photos/400/300?random=6',
    ],
    upvotesCount: 1,
    upvotes: [
      { name: 'Krish Kumar', designation: 'Developer' },
    ],
    commentsCount: 1,
    comments: [
      {
        user: { name: 'Rahul Verma', designation: 'React Native Dev' },
        text: 'Love this! Morning routines change everything.',
        upvotes: 3,
        replies: [
          { user: { name: 'Sneha Kapoor', designation: 'UI/UX Designer' }, text: 'Absolutely!' },
        ],
      },
    ],
    reposts: 3,
  },
];
