const moviesData = [
    {
        id: 1,
        title: 'Dune: Part Two',
        image: 'assect/Dune2.png',
        rating: 8.7,
        year: '2024',
        genre: 'Sci-Fi',
        description: 'Paul Atreides unites with Chani and the Fremen while seeking revenge against those who destroyed his family. An epic continuation of the Dune saga with stunning visuals and powerful storytelling.',
        duration: '2h 46m'
    },
    {
        id: 2,
        title: 'Oppenheimer',
        image: 'assect/op.png',
        rating: 8.9,
        year: '2023',
        genre: 'Biography',
        description: 'The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb. A masterful biographical thriller directed by Christopher Nolan.',
        duration: '3h 0m'
    },
    {
        id: 3,
        title: 'The Dark Knight',
        image: 'assect/Dark.jpg',
        rating: 9.0,
        year: '2008',
        genre: 'Action',
        description: 'When the menace known as the Joker wreaks havoc on Gotham, Batman must accept one of the greatest psychological and physical tests to fight injustice.',
        duration: '2h 32m'
    },
    {
        id: 4,
        title: 'Inception',
        image: 'assect/Inception.png',
        rating: 8.8,
        year: '2010',
        genre: 'Thriller',
        description: 'A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
        duration: '2h 28m'
    },
    {
        id: 5,
        title: 'Interstellar',
        image: 'assect/Interstellar.png',
        rating: 8.6,
        year: '2014',
        genre: 'Sci-Fi',
        description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival. An emotional journey through space and time.',
        duration: '2h 49m'
    },
    {
        id: 6,
        title: 'The Matrix',
        image: 'assect/matrix.png',
        rating: 8.7,
        year: '1999',
        genre: 'Action',
        description: 'A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.',
        duration: '2h 16m'
    }
];
const tvShowsData = [
    {
        id: 1,
        title: 'Breaking Bad',
        image: 'assect/tv/BreakingBad.jpg',
        rating: 9.5,
        year: '2008',
        genre: 'Drama',
        description: 'A chemistry teacher diagnosed with cancer turns to cooking meth to secure his family\'s future.',
        duration: '45m per episode'
    },
    {
        id: 2,
        title: 'Stranger Things',
        image: 'assect/tv/StrangerThings.jpg',
        rating: 8.7,
        year: '2016',
        genre: 'Sci-Fi',
        description: 'Kids in a small town uncover supernatural mysteries in their town.',
        duration: '50m per episode'
    },
    {
        id: 3,
        title: 'The Crown',
        image: 'assect/tv/TheCrown.jpg',
        rating: 8.6,
        year: '2016',
        genre: 'Drama',
        description: 'Chronicles the reign of Queen Elizabeth II from the 1940s to modern times.',
        duration: '58m per episode'
    },
    {
        id: 4,
        title: 'Succession',
        image: 'assect/tv/Succession.jpg',
        rating: 8.9,
        year: '2018',
        genre: 'Drama',
        description: 'A dysfunctional family fights for control of their media empire.',
        duration: '60m per episode'
    },
    {
        id: 5,
        title: 'The Office',
        image: 'assect/tv/TheOffice.jpg',
        rating: 9.0,
        year: '2005',
        genre: 'Comedy',
        description: 'A mockumentary on a group of office workers and their daily lives.',
        duration: '22m per episode'
    }
];

const categoriesData = [
    { name: 'Action', image: 'assect/categories/Action.jpg', count: 245 },
    { name: 'Comedy', image: 'assect/categories/Comedy.jpg', count: 189 },
    { name: 'Drama', image: 'assect/categories/Drama.jpg', count: 312 },
    { name: 'Sci-Fi', image: 'assect/categories/SciFi.jpg', count: 156 },
    { name: 'Thriller', image: 'assect/categories/Thriller.jpg', count: 198 },
    { name: 'Romance', image: 'assect/categories/Romance.jpg', count: 221 },
    { name: 'Horror', image: 'assect/categories/Horror.jpg', count: 134 },
    { name: 'Documentary', image: 'assect/categories/Documentary.jpg', count: 167 },
    { name: 'Animation', image: 'assect/categories/Animation.jpg', count: 203 },
    { name: 'Fantasy', image: 'assect/categories/Fantasy.jpg', count: 178 },
    { name: 'Crime', image: 'assect/categories/Crime.jpg', count: 145 },
    { name: 'Family', image: 'assect/categories/Family.jpg', count: 256 }
];

const liveChannelsData = [
    { name: 'HBO', image: 'assect/channels/HBO.jpg', isLive: true, currentShow: 'Game of Thrones' },
    { name: 'Discovery', image: 'assect/channels/Discovery.jpg', isLive: true, currentShow: 'Planet Earth' },
    { name: 'Star Sports', image: 'assect/channels/StarSports.webp', isLive: true, currentShow: 'Live Cricket' },
    { name: 'Comedy Central', image: 'assect/channels/ComedyCentral.jpg', isLive: true, currentShow: 'Stand Up Special' }
];

const sportsData = {
    liveMatches: [
        {
            sport: 'Cricket',
            team1: 'India',
            team2: 'Australia',
            score1: '245/5',
            score2: '198/8',
            image: 'assect/sports/live/Cricket.jpg',
            isLive: true,
            time: 'Live Now'
        },
        {
            sport: 'Football',
            team1: 'Manchester United',
            team2: 'Liverpool',
            score1: '2',
            score2: '1',
            image: 'assect/sports/live/FootballLive.jpg',
            isLive: true,
            time: "75' min"
        }
    ],

    upcomingMatches: [
        {
            sport: 'Tennis',
            team1: 'Djokovic',
            team2: 'Nadal',
            image: 'assect/sports/upcoming/Tennis.jpg',
            isLive: false,
            time: 'Today, 6:00 PM'
        },
        {
            sport: 'Basketball',
            team1: 'Lakers',
            team2: 'Warriors',
            image: 'assect/sports/upcoming/Basketball.jpg',
            isLive: false,
            time: 'Tomorrow, 8:00 PM'
        },
        {
            sport: 'F1 Racing',
            team1: 'Monaco Grand Prix',
            team2: '',
            image: 'assect/sports/upcoming/F1.jpg',
            isLive: false,
            time: 'Sunday, 2:00 PM'
        },
        {
            sport: 'Boxing',
            team1: 'Fury',
            team2: 'Usyk',
            image: 'assect/sports/upcoming/Boxing.jpg',
            isLive: false,
            time: 'Saturday, 10:00 PM'
        }
    ]
};


