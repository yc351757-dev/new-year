import type { SiteConfig } from '../types/universe';

/**
 * =========================================================================
 *  OUR LITTLE UNIVERSE ❤️ — MASTER CUSTOMIZATION CONFIG
 * =========================================================================
 *  Edit ANYTHING below to personalize this website for Amanda!
 *
 *  Quick Guide:
 *  1. PHOTOS: Replace files in `/public/images/` or change `src` URLs below.
 *     (You can also upload photos live inside the website's Photo Gallery!)
 *  2. SONG: Drop your legitimate MP3 file in `/public/audio/our-song.mp3`
 *     and set `song.audioUrl` to `"/audio/our-song.mp3"`.
 *     (Leave empty `""` to use the gentle built-in music-box preview until
 *     you connect your own audio file — or upload one directly in the player.)
 *  3. COUNTDOWN DATE: Set `countdown.meetingDate` to an ISO string such as:
 *     "2027-07-18T14:30:00+05:30"
 *     Leave it as `null` until you know your meeting date!
 *  4. TIMELINE, QUIZ, REASONS, LOVE LETTER: Edit the text directly below.
 *  5. LIVE CUSTOMIZER: Amanda or you can also tweak key settings using the
 *     small settings icon in the top navigation bar (saved in localStorage).
 * =========================================================================
 */

export const SITE_CONFIG: SiteConfig = {
  websiteName: 'Our Little Universe ❤️',
  subtitle: 'Two hearts, two countries, one beautiful story.',
  boyfriendName: 'Me', // <-- Replace with your name (e.g., 'Yash')
  girlfriendName: 'Amanda',
  year: 2027,

  opening: {
    greeting: 'Hey Amanda ❤️',
    lead: 'I made something special for you...',
    buttonLabel: 'Open Your Surprise 💌',
    revealHeading: 'Happy New Year 2027, My Love',
    revealMessage:
      'Somewhere between India and Indonesia, beneath the very same moon, you became my favourite place to come home to. Come step inside our little universe.',
    enterLabel: 'Enter Our Universe ✨',
  },

  /**
   * SECTION 3: OUR LOVE STORY TIMELINE
   * Replace the placeholder dates and descriptions with your real milestones!
   */
  timeline: [
    {
      id: 't1',
      date: '[Add Date — e.g., Day We Met]',
      title: 'The Beginning of Us',
      tag: 'Chapter 01',
      description:
        'Two paths from two different countries crossed at the exact right moment. I had no idea a single hello would turn into my favourite story.',
      emoji: '✨',
      isEditablePlaceholder: true,
    },
    {
      id: 't2',
      date: '[Add Date — e.g., First Long Talk]',
      title: 'Our First Endless Conversations',
      tag: 'Chapter 02',
      description:
        'Hours started feeling like minutes. One message turned into late-night talks, shared laughter, and checking my phone with a smile every morning.',
      emoji: '💬',
      isEditablePlaceholder: true,
    },
    {
      id: 't3',
      date: '[Add Date — e.g., Special Memory]',
      title: 'Moments Across the Miles',
      tag: 'Chapter 03',
      description:
        'Screen calls, voice notes, random photos of our skies, and sharing songs like "They Call This Love" — somehow you made 5,000 kilometres feel soft.',
      emoji: '🌙',
      isEditablePlaceholder: true,
    },
    {
      id: 't4',
      date: '[Add Date — e.g., Turning Point]',
      title: 'When I Knew It Was Real',
      tag: 'Chapter 04',
      description:
        'Through busy days and different time zones, you were the one person I wanted to tell everything to. My favourite notification, my safest calm.',
      emoji: '💗',
      isEditablePlaceholder: true,
    },
    {
      id: 't5',
      date: 'Always & Forever',
      title: 'Our Promises to Each Other',
      tag: 'Chapter 05',
      description:
        'To stay patient through the waiting, honest through the hard days, gentle with each other’s hearts, and to never stop choosing us.',
      emoji: '🤍',
    },
    {
      id: 't6',
      date: '2027 & Beyond',
      title: 'Our Dreams Together',
      tag: 'Chapter 06',
      description:
        'Our very first hug, walking hand in hand under Indonesian sunsets, exploring India together, and turning "I miss you" into "I’m right here."',
      emoji: '✈️',
    },
  ],

  /**
   * SECTION 4: PHOTO GALLERY
   * Replace `/images/...` with your own photographs placed inside `public/images/`.
   */
  gallery: [
    {
      id: 'g1',
      src: '/images/gallery-moon.jpg',
      title: 'Same Moon, Two Skies',
      caption: 'Whenever I miss you, I look up and remember we are standing under the exact same moon.',
      date: '[Editable Date]',
      category: 'Forever Memories',
      aspect: 'portrait',
    },
    {
      id: 'g2',
      src: '/images/gallery-scrapbook.jpg',
      title: 'Quiet Little Moments',
      caption: 'Tea, warm lights, thoughts of you, and a thousand tiny things I want to tell you in person.',
      date: '[Editable Date]',
      category: 'Our Moments',
      aspect: 'portrait',
    },
    {
      id: 'g3',
      src: '/images/dream-indonesia.jpg',
      title: 'Golden Shores in Indonesia',
      caption: 'I keep picturing the day I finally watch a sunset like this right beside you.',
      date: '[Editable Date]',
      category: 'My Favourite Pictures',
      aspect: 'landscape',
    },
    {
      id: 'g4',
      src: '/images/dream-india.jpg',
      title: 'Warm Lights in India',
      caption: 'Waiting to show you my home, the lantern skies, and all the corners I want you to see.',
      date: '[Editable Date]',
      category: 'My Favourite Pictures',
      aspect: 'landscape',
    },
    {
      id: 'g5',
      src: '/images/dream-sunset.jpg',
      title: 'Someday Soon, Side by Side',
      caption: 'No screens, no time lag — just the ocean, the dusk sky, and your hand in mine.',
      date: '[Editable Date]',
      category: 'Forever Memories',
      aspect: 'portrait',
    },
    {
      id: 'g6',
      src: '/images/dream-future.jpg',
      title: 'Stargazing Together',
      caption: 'Of all the stars in the universe, somehow my favourite one lives in Indonesia.',
      date: '[Editable Date]',
      category: 'Our Moments',
      aspect: 'portrait',
    },
    {
      id: 'g7',
      src: '/images/gallery-airport.jpg',
      title: 'The Day Distance Ends',
      caption: 'The prettiest view in the world will be seeing you walk toward me for the very first time.',
      date: '[Editable Date]',
      category: 'Forever Memories',
      aspect: 'portrait',
    },
    {
      id: 'g8',
      src: '/images/gallery-letter.jpg',
      title: 'Every Word Kept Safe',
      caption: 'Every message and late-night call is a little keepsake I’m saving in my heart.',
      date: '[Editable Date]',
      category: 'Our Moments',
      aspect: 'square',
    },
  ],

  /**
   * SECTION 5: INDIA TO INDONESIA DISTANCE MAP
   * Update cities/coords to your exact cities if you want exact km!
   * Default: New Delhi, India -> Jakarta, Indonesia.
   */
  distance: {
    fromCountry: 'India',
    fromFlag: '🇮🇳',
    fromCity: 'India', // e.g., 'Mumbai' or 'New Delhi'
    fromLabel: 'My Heart',
    fromCoords: [77.209, 28.6139], // [longitude, latitude]
    fromTimezone: 'Asia/Kolkata',
    toCountry: 'Indonesia',
    toFlag: '🇮🇩',
    toCity: 'Indonesia', // e.g., 'Jakarta' or 'Bali'
    toLabel: 'Amanda',
    toCoords: [106.8456, -6.2088], // [longitude, latitude]
    toTimezone: 'Asia/Jakarta', // WIB (UTC+7). Use 'Asia/Makassar' (WITA) or 'Asia/Jayapura' (WIT) if needed.
    message: 'Different countries, different skies, but the same moon and the same love.',
    note: 'You can update our exact cities & time zones in src/config/siteConfig.ts anytime.',
  },

  /**
   * SECTION 6: OUR MUSIC CORNER
   * To play your legitimate audio file:
   * 1. Place the file at `public/audio/they-call-this-love.mp3`
   * 2. Change `audioUrl` below to `'/audio/they-call-this-love.mp3'`
   *    (Or click "Load Your Audio File" inside the player UI!)
   */
  song: {
    title: 'They Call This Love',
    artist: '[Add Artist Name — e.g., Elliot James Reay]',
    albumArt: '/images/album-cover.jpg',
    audioUrl: '', // Connect your own authorized MP3 URL or local path `/audio/our-song.mp3`
    subtitle: 'Our special song — press play whenever you miss me.',
    instructions:
      'Connect your own licensed audio file by uploading an MP3 right here or setting `song.audioUrl` in src/config/siteConfig.ts.',
  },

  /**
   * SECTION 7: LOVE QUIZ (12 Editable Questions)
   * Update placeholder questions/options/correctIndex with your real memories!
   */
  quiz: {
    questions: [
      {
        id: 'q1',
        question: 'Which country does Amanda live in? 🇮🇩',
        options: ['Malaysia', 'Indonesia', 'Philippines', 'Thailand'],
        correctIndex: 1,
        note: 'Home to the sweetest heart in our universe.',
      },
      {
        id: 'q2',
        question: 'Which country do I live in? 🇮🇳',
        options: ['India', 'Nepal', 'Sri Lanka', 'Singapore'],
        correctIndex: 0,
        note: 'Sending you all my warmth from across the ocean.',
      },
      {
        id: 'q3',
        question: 'What is our special song in the Music Corner? 🎵',
        options: ['Golden Hour', 'They Call This Love', 'Perfect', 'Lover'],
        correctIndex: 1,
        note: 'Every time it plays, it feels like you are right here.',
      },
      {
        id: 'q4',
        question: 'What connects our two countries every single night? 🌙',
        options: ['A secret bridge', 'The same moon & sky', 'A magic postcard', 'A paper boat'],
        correctIndex: 1,
        note: 'Different skies, same moon, same love.',
      },
      {
        id: 'q5',
        question: '[Editable] Where do we actually live (our cities)? 📍',
        options: [
          '[Your City] & [Amanda’s City]',
          'Mars & Venus',
          'Dreamland & Starlight',
          'Paris & Tokyo',
        ],
        correctIndex: 0,
        note: 'Tip: Replace with your real city names in siteConfig.ts!',
        isPlaceholder: true,
      },
      {
        id: 'q6',
        question: '[Editable] What is our dream first-meeting destination? ✈️',
        options: [
          '[Edit: Our Dream Place]',
          'A quiet mountain cabin',
          'A snowy village',
          'A rooftop garden',
        ],
        correctIndex: 0,
        note: 'Anywhere with you is my dream destination.',
        isPlaceholder: true,
      },
      {
        id: 'q7',
        question: '[Editable] What is our favourite shared memory so far? 💭',
        options: [
          '[Edit: Our Favourite Memory]',
          'Sending funny memes at 2 AM',
          'Falling asleep on call',
          'Planning our future trips',
        ],
        correctIndex: 0,
        note: 'Customize this option with the moment that makes you both smile most.',
        isPlaceholder: true,
      },
      {
        id: 'q8',
        question: '[Editable] How long have we been waiting to finally meet? ⏳',
        options: [
          '[Edit: Our Exact Duration]',
          'A whole lifetime of longing',
          'Way too many sunsets',
          'Counting every single day',
        ],
        correctIndex: 0,
        note: 'Every day of waiting makes the first hug sweeter.',
        isPlaceholder: true,
      },
      {
        id: 'q9',
        question: 'What year are we stepping into together with this surprise? 🎆',
        options: ['2025', '2026', '2027', '2030'],
        correctIndex: 2,
        note: 'New year 2027, same person, same love!',
      },
      {
        id: 'q10',
        question: '[Editable] What’s the very first thing we’ll do when we meet? 🤍',
        options: [
          'The longest, tightest hug ever',
          'Stare at each other in disbelief',
          'Take a million photos',
          'All of the above!',
        ],
        correctIndex: 3,
        note: 'Definitely all of the above — starting with that hug.',
      },
      {
        id: 'q11',
        question: 'Approximately how far apart are New Delhi & Jakarta? 🌏',
        options: ['~1,200 km', '~2,800 km', '~5,000 km', '~11,000 km'],
        correctIndex: 2,
        note: 'Around 5,000 km — and still not far enough to change how I feel.',
      },
      {
        id: 'q12',
        question: 'Who owns my whole heart, even from another country? ❤️',
        options: ['Amanda', 'Still Amanda', 'Always Amanda', 'Forever Amanda'],
        correctIndex: 0,
        note: 'Trick question — every single answer is Amanda!',
      },
    ],
    perfectMessage:
      'A perfect score! You know our little universe by heart — just like I know you’re my favourite person in the whole world. ❤️',
    greatMessage:
      'You did so wonderfully, Amanda! Every little detail we share is my favourite part of every day. 💕',
    sweetMessage:
      'Score doesn’t even matter — what matters is that I get to keep making a thousand new memories with you in 2027. ✨',
  },

  /**
   * SECTION 8 (GAME 4): OUR LOVE TRIVIA
   */
  trivia: {
    questions: [
      {
        id: 'tr1',
        prompt: 'Which gift is better than anything wrapped in a box?',
        options: ['A late-night call with you', 'A million coins', 'A sports car', 'A castle'],
        correctIndex: 0,
        reaction: 'Your voice fixes even the longest days.',
      },
      {
        id: 'tr2',
        prompt: 'When we finally see each other in person, how fast will time feel?',
        options: ['Way too fast', 'Slow motion', 'Both at the same time', 'Frozen'],
        correctIndex: 2,
        reaction: 'Pure movie magic — slow motion and flying by at once.',
      },
      {
        id: 'tr3',
        prompt: 'What is the unofficial timezone of our relationship?',
        options: ['GMT', 'IST', 'WIB', 'Whenever we miss each other'],
        correctIndex: 3,
        reaction: 'No clock can decide when I think about you.',
      },
      {
        id: 'tr4',
        prompt: 'Which country do I want to explore first with my favourite tour guide?',
        options: ['Indonesia 🇮🇩', 'Antarctica', 'Atlantis', 'Moon'],
        correctIndex: 0,
        reaction: 'And right after that, I’m bringing you to see India 🇮🇳!',
      },
      {
        id: 'tr5',
        prompt: 'What’s the truth about long distance?',
        options: ['It lasts forever', 'It is temporary', 'It weakens love', 'It wins'],
        correctIndex: 1,
        reaction: 'Distance is temporary. You are my favourite forever.',
      },
    ],
    surpriseMessage:
      'Surprise unlocked! Every trivia night with you ends with the same prize: my promise to keep loving you harder, kinder, and closer every single day of 2027. 💌',
  },

  /**
   * SECTION 9: 20 REASONS WHY I LOVE YOU (All Editable!)
   */
  reasons: [
    {
      id: 1,
      title: 'Your Smile',
      message: 'Because one smile from you can instantly turn my worst day into something soft and golden.',
      accent: 'pink',
    },
    {
      id: 2,
      title: 'Your Beautiful Heart',
      message: 'The kindness and warmth you carry for the people you love is honestly rare and unforgettable.',
      accent: 'lavender',
    },
    {
      id: 3,
      title: 'Your Personality',
      message: 'Sweet, funny, genuine, a little playful — being around your energy never gets old.',
      accent: 'cream',
    },
    {
      id: 4,
      title: 'How You Make Distance Smaller',
      message: 'Even across countries and time zones, somehow you feel closer to me than anyone nearby.',
      accent: 'rose',
    },
    {
      id: 5,
      title: 'Your Laugh',
      message: 'It’s still my favourite sound in the entire world — better than any song on repeat.',
      accent: 'pink',
    },
    {
      id: 6,
      title: 'Your Good Morning Texts',
      message: 'Starting my day with your name on my screen makes mornings actually worth waking up for.',
      accent: 'lavender',
    },
    {
      id: 7,
      title: 'The Way You Care',
      message: 'You notice the tiny details, check in gently, and make me feel genuinely seen.',
      accent: 'cream',
    },
    {
      id: 8,
      title: 'Your Voice',
      message: 'Soft, calming, and instantly feels like home no matter how chaotic my day has been.',
      accent: 'rose',
    },
    {
      id: 9,
      title: 'Your Patience',
      message: 'For staying gentle and understanding through the waiting, the miles, and the quiet hours.',
      accent: 'pink',
    },
    {
      id: 10,
      title: 'Your Little Stories',
      message: 'I love hearing about your ordinary day — every small detail becomes special when it’s yours.',
      accent: 'lavender',
    },
    {
      id: 11,
      title: 'Your Strength',
      message: 'You handle life with so much grace, even on the days you feel tired. I’m so proud of you.',
      accent: 'cream',
    },
    {
      id: 12,
      title: 'The Way You Make Me Happy',
      message: 'You don’t even have to try — just being yourself brings peace straight to my chest.',
      accent: 'rose',
    },
    {
      id: 13,
      title: 'Your Eyes',
      message: 'I can’t wait for the day I don’t see them through a screen, and finally look right into them.',
      accent: 'pink',
    },
    {
      id: 14,
      title: 'How You Inspire Me',
      message: 'Loving you makes me want to grow kinder, work harder, and build a future worthy of us.',
      accent: 'lavender',
    },
    {
      id: 15,
      title: 'Your Honesty',
      message: 'With you I never have to guess — your sincerity makes everything feel safe and steady.',
      accent: 'cream',
    },
    {
      id: 16,
      title: 'Our Silly Moments',
      message: 'The random jokes and effortless laughter that remind me you’re my best friend too.',
      accent: 'rose',
    },
    {
      id: 17,
      title: 'Your Warmth at Night',
      message: 'Saying goodnight to you makes the quiet dark feel softer, like we’re sharing the same sky.',
      accent: 'pink',
    },
    {
      id: 18,
      title: 'That You Chose Me',
      message: 'Out of all the people in this huge world, you chose to build this little universe with me.',
      accent: 'lavender',
    },
    {
      id: 19,
      title: 'Our Future Dreams',
      message: 'Every sunset, trip, and quiet morning I imagine for tomorrow has your face in it.',
      accent: 'cream',
    },
    {
      id: 20,
      title: 'Simply Because You’re Amanda',
      message: 'No list of twenty could ever finish explaining it. I just love you, completely and endlessly.',
      accent: 'rose',
    },
  ],

  /**
   * SECTION 10: OUR FUTURE TOGETHER DREAM BOARD
   */
  dreams: [
    {
      id: 'd1',
      title: 'Our First Meeting',
      location: 'The Moment Distance Ends',
      description: 'Seeing your face in real life for the very first time and realizing it wasn’t just a dream.',
      image: '/images/gallery-airport.jpg',
      tag: 'Chapter One',
    },
    {
      id: 'd2',
      title: 'Our First Hug',
      location: 'Right Where You Belong',
      description: 'Holding you tight and letting go of every single mile we ever had to wait through.',
      image: '/images/dream-sunset.jpg',
      tag: 'Top Wish',
    },
    {
      id: 'd3',
      title: 'Exploring Indonesia',
      location: 'Indonesia 🇮🇩',
      description: 'Warm tropical evenings, hidden beaches, street food together, and letting you show me your world.',
      image: '/images/dream-indonesia.jpg',
      tag: 'Adventure',
    },
    {
      id: 'd4',
      title: 'Visiting India Together',
      location: 'India 🇮🇳',
      description: 'Glowing lanterns, heritage palaces, delicious chai, and introducing you to every piece of my home.',
      image: '/images/dream-india.jpg',
      tag: 'Adventure',
    },
    {
      id: 'd5',
      title: 'Watching Sunsets Side by Side',
      location: 'Under One Horizon',
      description: 'No more sending pictures of our separate skies — just watching the exact same sunset together.',
      image: '/images/gallery-moon.jpg',
      tag: 'Golden Hour',
    },
    {
      id: 'd6',
      title: 'Travelling & Building Our Future',
      location: 'Everywhere Together',
      description: 'Stargazing nights, new passport stamps, quiet ordinary mornings, and a lifetime of choosing each other.',
      image: '/images/dream-future.jpg',
      tag: 'Forever',
    },
  ],

  /**
   * SECTION 11: COUNTDOWN TO OUR FIRST MEETING
   * Keep `meetingDate: null` until you confirm your real meeting date!
   * Example when ready: '2027-08-20T12:00:00+07:00'
   */
  countdown: {
    meetingDate: null,
    heading: 'Countdown to Our First Meeting',
    unconfiguredMessage: 'Every day brings us one step closer.',
    subtext:
      'Once our tickets are booked and our date is set, add it here and watch the seconds melt down to our first hug.',
    arrivedMessage: 'The waiting is finally over — we’re under the same sky! ❤️',
  },

  /**
   * SECTION 12: PERSONAL LOVE LETTER
   */
  loveLetter: {
    heading: 'To the girl who makes my world beautiful...',
    salutation: 'My dearest Amanda,',
    paragraphs: [
      'Sometimes I stop and think about how wild and wonderful it is that out of billions of people on this earth, my heart somehow found yours across two different countries and an ocean between us.',
      'Loving you from a distance has taught me a quieter, deeper kind of love. It lives in the little things — waiting for your name to light up my screen, replaying your laugh in my head, telling you about the most ordinary parts of my day just because sharing them with you makes them feel warm.',
      'I won’t pretend the missing doesn’t ache sometimes. There are nights when I wish I could simply hand you a cup of tea, wipe away your stress, or sit beside you in comfortable silence without a screen in between. Even on those nights, though, I look up at the moon and feel grateful — because it’s the same moon watching over you in Indonesia.',
      'Thank you for being patient with the miles. Thank you for every conversation, every sleepy goodnight, every moment you made me feel chosen and cared for. You have made my world softer, brighter, and genuinely happier just by being in it.',
      'As we step into 2027 together, I don’t know the exact day our countdown will hit zero — but I know with my whole heart that every day we wait is bringing us closer to that first hug. Until then, I’m right here, loving you across every kilometre, saving every sunrise for the day I can finally watch it beside you.',
    ],
    closing: 'Always yours, from India to Indonesia,',
    signature: 'With all my love ❤️',
    psNote: 'P.S. Press play on "They Call This Love" and read this again whenever you miss me.',
  },

  /**
   * SECTION 13: NEW YEAR 2027 CELEBRATION
   */
  newYear: {
    heading: 'Happy New Year 2027, Amanda! ❤️',
    subtext: 'New year, same person, same love, and a thousand new memories waiting for us.',
    buttonLabel: 'Open My Final Promise ✨',
    finalMessage: 'Distance is temporary. You are my favourite forever. ❤️',
    finalSubtext: 'Here’s to 2027 — the year that brings our hearts even closer.',
  },
};
