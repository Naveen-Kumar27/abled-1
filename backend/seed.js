require('dotenv').config();
const mongoose = require('mongoose');
const Course = require('./models/Course');
const Chapter = require('./models/Chapter');

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/inclusive_learning');
    console.log('✅ MongoDB Connected for Seeding');

    await Course.deleteMany();
    await Chapter.deleteMany();
    console.log('🗑️  Cleared existing data');

    // ─── Course 1: Braille Learning (Blind) ─────────────────────────
    const brailleCourse = await Course.create({
      title: 'Learn Braille Language',
      disabilityType: 'Blind',
      description: 'A comprehensive audio-guided course to learn the Braille language system from scratch — from the basic alphabet to full sentences.',
    });

    await Chapter.insertMany([
      {
        courseId: brailleCourse._id,
        title: 'Chapter 1: Introduction to Braille',
        content: `Braille is a tactile writing system used by people who are blind or visually impaired. It was invented by Louis Braille in 1824 when he was just 15 years old.\n\nBraille is read by moving the fingers across raised dots on paper. Each character is made up of a cell that has two columns of three dots, giving six possible dot positions.\n\nToday, Braille is used in over 133 languages worldwide and is essential for literacy among the blind community. Learning Braille opens doors to independence in reading labels, menus, elevator buttons, and more.\n\nIn this course, we will go step by step — starting from the very basics and building up to full sentences and numbers.`,
        audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
      },
      {
        courseId: brailleCourse._id,
        title: 'Chapter 2: The Braille Alphabet',
        content: `The Braille alphabet uses cells of six raised dots arranged in a 2×3 grid. Each letter is represented by a unique pattern of raised dots.\n\nLetters A through J use only the top four dots.\nLetters K through T are formed by adding dot 3 to the A-J patterns.\nLetters U, V, X, Y, Z use both lower dots.\n\nHere are the first ten letters:\n• A = dot 1\n• B = dots 1, 2\n• C = dots 1, 4\n• D = dots 1, 4, 5\n• E = dots 1, 5\n• F = dots 1, 2, 4\n• G = dots 1, 2, 4, 5\n• H = dots 1, 2, 5\n• I = dots 2, 4\n• J = dots 2, 4, 5\n\nPractice recognizing these patterns by touch. Start with just A, B, and C before moving on.`,
        audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
      },
      {
        courseId: brailleCourse._id,
        title: 'Chapter 3: Numbers in Braille',
        content: `Numbers in Braille use the same cells as letters A through J, but preceded by a special "number indicator" symbol.\n\nThe number indicator is formed using dots 3, 4, 5, 6 — this signals that the following characters represent numbers.\n\nNumber mappings:\n• 1 = A pattern (dot 1)\n• 2 = B pattern (dots 1, 2)\n• 3 = C pattern (dots 1, 4)\n• 4 = D pattern (dots 1, 4, 5)\n• 5 = E pattern (dots 1, 5)\n• 6 = F pattern (dots 1, 2, 4)\n• 7 = G pattern (dots 1, 2, 4, 5)\n• 8 = H pattern (dots 1, 2, 5)\n• 9 = I pattern (dots 2, 4)\n• 0 = J pattern (dots 2, 4, 5)\n\nPractice writing your phone number, birth year, or house number using Braille numbers!`,
        audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
      },
      {
        courseId: brailleCourse._id,
        title: 'Chapter 4: Words and Sentences',
        content: `Now that you know the alphabet and numbers, let us form words and sentences in Braille.\n\nIn Grade 1 Braille, every word is spelled out letter by letter. Grade 2 Braille uses contractions to speed up reading — but we start with Grade 1.\n\nCommon words to practice:\n• Hello: h-e-l-l-o\n• Home: h-o-m-e\n• Help: h-e-l-p\n• Learn: l-e-a-r-n\n• Read: r-e-a-d\n\nSpacing: A blank cell (no raised dots) separates words.\nCapitalization: A special cell (dot 6) before a letter makes it uppercase.\nPunctuation: Each punctuation mark has its own assigned Braille cell.\n\nTry reading: "I can read Braille." — practice one word at a time, then put them together. Congratulations on completing the Braille Language course!`,
        audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
      },
    ]);

    // ─── Course 2: Sign Language (Deaf & Dumb) ──────────────────────
    const signLanguageCourse = await Course.create({
      title: 'Sign Language Basics',
      disabilityType: 'Deaf & Dumb',
      description: 'Image and video-based tutorials to master common sign language gestures for everyday communication.',
    });

    await Chapter.insertMany([
      {
        courseId: signLanguageCourse._id,
        title: 'Chapter 1: Introduction to Sign Language',
        content: `Sign language is a visual language that uses hand gestures, facial expressions, and body posture to communicate.\n\nThere are many sign languages around the world — American Sign Language (ASL), British Sign Language (BSL), Indian Sign Language (ISL), and hundreds more. Each has its own grammar and vocabulary.\n\nSign language is NOT a word-for-word translation of spoken English. It has its own sentence structure and grammar rules.\n\nWhy learn sign language?\n• Communicate with the Deaf community\n• An official language in many countries\n• Develops spatial reasoning and visual skills\n• Bridges communication gaps in daily life\n\nIn this course, we focus on American Sign Language (ASL) fundamentals — starting with the alphabet and moving to common phrases.`,
        videoUrl: 'https://www.youtube.com/embed/v1desDduz5M',
      },
      {
        courseId: signLanguageCourse._id,
        title: 'Chapter 2: The ASL Alphabet',
        content: `The ASL manual alphabet (fingerspelling) lets you spell out any word using your hand.\n\nTips for fingerspelling:\n• Hold your dominant hand at shoulder height\n• Face your palm outward toward the viewer\n• Move smoothly between letters — do not bounce\n• Pause slightly between words\n\nLetters A-E overview:\n• A: Fist with thumb on side\n• B: Four fingers together, pointing up; thumb folded in\n• C: Curved hand like the letter C\n• D: Index finger up, thumb and other fingers form a circle\n• E: Fingers curled, thumb tucked under\n\nPractice fingerspelling your name slowly, then build up speed. Fingerspelling is the foundation of ASL and is used constantly for names, technical terms, and new words.`,
        videoUrl: 'https://www.youtube.com/embed/tkMg8g8vVUo',
      },
      {
        courseId: signLanguageCourse._id,
        title: 'Chapter 3: Common Words & Greetings',
        content: `Now let us learn essential everyday words in ASL. These signs will let you communicate in common situations immediately.\n\nGreetings:\n• Hello: Wave your open hand near your forehead outward\n• Good morning: Start with "Good" (flat hand from chin downward) then "Morning" (bend forearm upward)\n• Thank you: Touch your chin/lips with your flat hand, then move it forward\n• Please: Rub your flat hand in a circle over your chest\n• Sorry: Rub your fist in a circle over your chest\n\nBasic Questions:\n• What? Wiggle your fingers while holding hands out\n• Where? Shake your index finger side to side\n• Who? Make a circle near your chin with your index finger\n• How? Knuckles together, then rotate both hands downward\n\nPractice these by watching the video carefully and mirroring each gesture.`,
        videoUrl: 'https://www.youtube.com/embed/0FcwzMq4iWg',
      },
      {
        courseId: signLanguageCourse._id,
        title: 'Chapter 4: Daily Communication',
        content: `In this final chapter, we put everything together to form practical sentences for daily life.\n\nUseful daily phrases:\n• "I need help" — Sign I, NEED, HELP\n• "Where is the bathroom?" — WHERE, BATHROOM (sign B and move sideways)\n• "Nice to meet you" — NICE, MEET, YOU\n• "I do not understand" — I, NOT, UNDERSTAND (shake head with UNDERSTAND sign)\n• "Please repeat that" — PLEASE, AGAIN / REPEAT\n• "How are you?" — HOW, YOU? (raised eyebrows for question)\n\nSentence structure in ASL:\nASL typically uses a Topic-Comment structure:\nExample: "STORE I GO" (At the store, I go) instead of "I go to the store."\n\nFacial expressions are grammar:\n• Eyebrows raised = yes/no question\n• Eyebrows furrowed = wh-question (who, what, where)\n• Head shake = negation\n\nCongratulations! You have completed Sign Language Basics. Keep practicing every day for fluency.`,
        videoUrl: 'https://www.youtube.com/embed/HUdrHwdJBdU',
      },
    ]);

    // ─── Course 3: General Accessibility (Physical Disability) ───────
    const physicalCourse = await Course.create({
      title: 'General Accessibility Learning',
      disabilityType: 'Physical Disability',
      description: 'Learn effectively using voice navigation, keyboard-only mode, and our fully accessible UI design.',
    });

    await Chapter.insertMany([
      {
        courseId: physicalCourse._id,
        title: 'Chapter 1: Using Voice Navigation',
        content: `This platform is fully equipped with voice navigation — allowing you to control every feature hands-free.\n\nHow to activate voice navigation:\n1. Look for the 🎙️ microphone button at the bottom-right corner of the screen\n2. Click it once to start listening\n3. Speak your command clearly\n4. The platform will respond immediately\n\nAvailable voice commands:\n• "Go to dashboard" — Opens your learning dashboard\n• "Open courses" — Shows all available courses\n• "Read lesson" — Reads the current chapter aloud\n• "Next chapter" — Goes to the next chapter\n• "Previous chapter" — Goes to the previous chapter\n• "Sign out" — Logs you out\n• "Accessibility" — Opens accessibility settings\n\nTips for best results:\n• Speak clearly and at normal speed\n• Use Chrome or Edge for best Speech API support\n• Make sure your microphone is permitted by the browser`,
      },
      {
        courseId: physicalCourse._id,
        title: 'Chapter 2: Keyboard-Only Navigation',
        content: `Every single feature of this platform is accessible using only your keyboard — no mouse required.\n\nEssential keyboard shortcuts:\n• Tab — Move forward to the next interactive element\n• Shift + Tab — Move backward to the previous element\n• Enter or Space — Activate a button, link, or toggle\n• Arrow keys — Navigate within menus, lists, or carousels\n• Escape — Close a dialog or dropdown\n\nAccessibility features in this platform:\n• Visible focus outline on every element\n• Skip-to-content link at the top (press Tab once after loading)\n• All buttons and links have descriptive aria-labels\n• Form errors are announced to screen readers\n• Live regions announce dynamic content changes\n\nScreen reader tips:\n• Use NVDA (Windows), JAWS, or VoiceOver (Mac) for screen reading\n• Use Headings navigation (H key in NVDA) to jump between sections\n• Use the virtual cursor for reading page content`,
      },
      {
        courseId: physicalCourse._id,
        title: 'Chapter 3: Customizing Your Experience',
        content: `This platform offers several customization options to match your accessibility needs.\n\nAvailable settings (found in Accessibility Settings page):\n\n1. Dark Mode\n   Reduces glare and eye strain, especially beneficial in low-light environments. Automatically saved between sessions.\n\n2. Large Font Mode\n   Increases text size across all pages for improved readability. Works with both normal and dark modes.\n\n3. High Contrast Mode\n   Maximum black-and-white contrast for users with severe visual impairments. Overrides color themes.\n\nHow to reach settings:\n• Click "A11y" in the navigation bar\n• Or say "Accessibility" using voice navigation\n• Or navigate with Tab until you reach "A11y" and press Enter\n\nAll settings are saved automatically to your browser and persist across visits.`,
      },
      {
        courseId: physicalCourse._id,
        title: 'Chapter 4: Learning Strategies for Physical Disabilities',
        content: `Learning is most effective when the environment adapts to your needs. Here are proven strategies and platform features to maximize your learning efficiency.\n\nBreaks and Pacing:\n• Use the text-to-speech feature to listen while resting\n• Use voice commands to progress without physical interaction\n• Take advantage of audio tracks in Braille and Sign Language courses\n\nContent consumption strategies:\n• Use "Read Lesson Aloud" for passive listening without typing or clicking\n• Enable large font mode to reduce eye strain during long sessions\n• Use dark mode in the evenings to reduce screen fatigue\n\nNavigation efficiency:\n• Use the chapter number indicators at the top of each chapter to jump between lessons\n• The dashboard shows your personalized courses immediately after login\n• Use voice commands for the fastest navigation experience\n\nStay motivated:\n• Complete one chapter at a time\n• Use audio reinforcement by listening to lessons multiple times\n• Celebrate small wins — every chapter completed is an achievement!\n\nCongratulations on completing the General Accessibility Learning course!`,
      },
    ]);

    // ─── Course 4: Audio-Based Learning (Blind) ──────────────────────
    const audioCourse = await Course.create({
      title: 'Audio-Based Lessons',
      disabilityType: 'Blind',
      description: 'Specially designed audio-first lessons covering a wide range of topics, entirely through spoken content and sound.',
    });

    await Chapter.insertMany([
      {
        courseId: audioCourse._id,
        title: 'Chapter 1: Getting Started with Audio Learning',
        content: `Welcome to Audio-Based Learning — a course designed entirely for auditory learners and those who rely on screen readers and text-to-speech.\n\nIn this course, every lesson is designed so that all content is fully accessible by ear. No visual charts, no image-only content — everything is described in text that can be read aloud.\n\nHow to get the most from this course:\n• Press "Read Lesson Aloud" at the top of each chapter page\n• Or use the voice command "Read Lesson" to start text-to-speech immediately\n• Audio tracks are provided for chapters that benefit from them\n• Take notes using voice-to-text tools on your device\n\nThis platform supports:\n• Browser-native text-to-speech (Web Speech API)\n• ARIA live regions for dynamic announcements\n• Screen reader compatible markup throughout\n\nLet us begin learning together!`,
        audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
      },
      {
        courseId: audioCourse._id,
        title: 'Chapter 2: Effective Listening Techniques',
        content: `Listening is a skill — and like any skill, it can be trained and improved.\n\nActive listening techniques:\n1. Set your intention — decide what you want to learn before the lesson starts\n2. Minimize distractions — use headphones and find a quiet space\n3. Pause and reflect — stop the audio after key points to absorb information\n4. Repeat sections — replay any part of the lesson that was unclear\n5. Visualize concepts — create mental images as you listen\n\nNote-taking while listening:\n• Use voice dictation to record notes hands-free\n• After listening, summarize what you learned out loud\n• Ask yourself: What was the main point? What examples were given?\n\nSetting your playback speed:\n• Start at normal speed (1x) and gradually increase to 1.25x or 1.5x\n• Slower speed (0.75x) helps when content is complex\n\nWith consistent practice, you can process and retain audio information faster than ever before.`,
        audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
      },
    ]);

    console.log('\n🎉 Database Seeded Successfully!\n');
    console.log('Courses created:');
    console.log(`  📖 Learn Braille Language (Blind) — 4 chapters`);
    console.log(`  🤟 Sign Language Basics (Deaf & Dumb) — 4 chapters`);
    console.log(`  ♿ General Accessibility Learning (Physical Disability) — 4 chapters`);
    console.log(`  🔊 Audio-Based Lessons (Blind) — 2 chapters`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding Error:', error);
    process.exit(1);
  }
};

seedData();
