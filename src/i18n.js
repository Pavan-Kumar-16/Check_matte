import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Translation resources
const resources = {
  en: {
    translation: {
      // Navbar
      home: 'Home',
      about: 'About',
      concept: 'Concept',
      howItWorks: 'How It Works',
      contact: 'Contact',
      rules: 'Rules & Regulations',
      // Hero
      checkMate: 'CHECK MATE',
      tagline: 'Where Love Meets Strategy',
      subtitle: 'A strategic dating reality experience where every connection is a move on the board.',
      watchTrailer: 'Watch Trailer',
      learnMore: 'Learn More',
      exploreShow: 'Explore the Show',
      comingSoon: 'Coming Soon',
      // About
      aboutTitle: 'About the Show',
      aboutHeading: 'A bold blend of love, strategy, and emotional intelligence.',
      aboutText1Rem: ' is a dating reality show where every connection is a move on the board. Contestants must balance heartfelt vulnerability with mind games, always staying two steps ahead to win the heart of the Jack of Hearts.',
      aboutText2Alt: 'Packed with emotional intelligence, romantic tension, and strategic gameplay, the show is built for viewers who love drama, passion, and intelligent matchmaking.',
      aboutTag: 'Love. Strategy. Drama.',
      aboutCardTitle: 'Emotional intelligence meets mind games',
      aboutCardDesc: 'Players must read the room, decode intentions, and make every move count in a high-stakes romantic battlefield.',
      showFormat: 'Show Format',
      aboutLi1: 'Heart strategy challenges',
      aboutLi2: 'Intimate confessional moments',
      aboutLi3: 'Unexpected alliances and twists',
      // Concept
      conceptSub: 'Concept',
      conceptHeading: 'The dating game is played like a chessboard.',
      conceptDesc: 'Every move is a statement. Contestants are cast as chess pieces — some revealing their true intentions, while others lurk in the shadows as hidden Checks.',
      conceptCard1Title: 'Real Players',
      conceptCard1Desc: 'Bold contestants who enter the game with open hearts and strategic intent. They move like queens, knights, and bishops across the board of romance.',
      conceptCard1Label: 'Open play',
      conceptCard1Tag: 'The Brave',
      conceptCard2Title: 'Checks',
      conceptCard2Desc: 'Hidden antagonists who challenge the couples and create tension with unexpected moves. They are the wildcards in the love match.',
      conceptCard2Label: 'Hidden danger',
      conceptCard2Tag: 'The Shadow',
      // How It Works
      howItWorksTitle: 'How It Works',
      hiwHeading: 'The journey through love, mapped like a mission.',
      hiwDesc: 'Follow the dramatic sequence from first auditions to the finale.',
      hiwTag1: 'Start here',
      hiwTag2: 'Final move',
      hiwTag3: 'Next step',
      auditions: 'Auditions',
      auditionsDesc: 'Talented and Bold contestants enter the arena and reveal their first moves.',
      entry: 'Entry',
      entryDesc: 'The cast enters the villa, forming alliances and first impressions.',
      tasks: 'Tasks',
      tasksDesc: 'Romantic and strategic challenges test hearts and minds.',
      clues: 'Clues',
      cluesDesc: 'Hidden clues surface to expose secrets and shift power.',
      elimination: 'Elimination',
      eliminationDesc: 'One player is sent home as the tension reaches its peak.',
      finale: 'Finale',
      finaleDesc: 'The last move decides who wins love and the crown.',
      // Features
      tasksTitle: 'Tasks',
      tasksDesc: 'Contestants compete in high-energy challenges that test chemistry, strategy, and emotional instinct.',
      datesTitle: 'Dates',
      datesDesc: 'Intimate moments staged like chapters in a romance thriller, each with high stakes.',
      strategyTitle: 'Strategy',
      strategyDesc: 'Every move is calculated; alliances form and betrayals play out like a chess match.',
      immunityTitle: 'Immunity',
      immunityDesc: 'Powerful advantages protect players from elimination and shift the game\'s momentum.',
      // Hosts
      hostSub: 'Your Guides',
      hostsTitleAlt: 'Meet the',
      host1Name: 'Daniel Rivera',
      host1Role: 'Lead Host',
      host1Desc: 'Charismatic TV veteran with 15 years in entertainment. Daniel brings warmth, wit, and the perfect dose of drama to every rose ceremony.',
      host2Name: 'Camila Santos',
      host2Role: 'Co-Host',
      host2Desc: 'Former relationship coach turned TV personality. Camila connects with contestants on a deeper level, guiding them through the highs and lows of love.',
      // The Almighty
      almightySectionName: 'The Almighty',
      invisibleVoice: 'Invisible Voice',
      controlsTheGame: 'Controls the Game',
      almightyDesc: 'An unseen authority with a commanding voice guides contestants through every twist. From the shadows, The Almighty delivers challenges, reveals secrets, and decides eliminations—shaping romance and fate without ever being seen.',
      // Elimination & Finale
      elimFinaleSubtitle: 'Elimination & Finale',
      elimFinaleTitle: 'One reveal ends the game — one confession crowns the winner.',
      elimFinaleDesc: 'Find the Check first, then watch the finale confession decide whose heart and strategy survive the board.',
      elimCardTitle: 'Elimination',
      elimCardDesc: 'Discover the hidden Check, expose the antagonist, and send them home before they strike again.',
      elimCardLabel: 'Spot the Check',
      elimCardTag: 'The Reveal',
      finaleCardTitle: 'Finale',
      finaleCardDesc: 'The last confession lands with full weight — the winner is decided by truth, trust, and a final move.',
      finaleCardLabel: 'Final confession',
      finaleCardTag: 'The Crown',
      // Footer
      footerTagline: 'A strategic dating reality experience.',
      copyright: '© 2026 CHECK MATE. All rights reserved.',
      // Rules
      rulesTitle: 'Rules & Regulations',
      rulesSubtitle: 'Official Guidelines for CHECK MATE',
      // Other
      currentLang: 'EN'
    }
  },
  kn: {
    translation: {
      // Navbar
      home: 'ಮುಖ್ಯ ಪುಟ',
      about: 'ಕುರಿತು',
      concept: 'ಸಂಕಲ್ಪ',
      howItWorks: 'ಇದು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ',
      contact: 'ಸಂಪರ್ಕ',
      rules: 'ನಿಯಮಗಳು ಮತ್ತು ನಿಯಮಾವಳಿ',
      // Hero
      checkMate: 'ಚೆಕ್ ಮೇಟ್',
      tagline: 'ಪ್ರೇಮ ತಂತ್ರದೊಂದಿಗೆ ಸಂಪರ್ಕವಾಗುತ್ತದೆ',
      subtitle: 'ಪ್ರತಿ ಸಂಪರ್ಕವು ಬೋರ್ಡ್‌ನಲ್ಲಿ ಒಂದು ಚಲನೆಯಾಗಿರುವ ತಂತ್ರದ ಡೇಟಿಂಗ್ ರಿಯಾಲಿಟಿ ಅನುಭವ.',
      watchTrailer: 'ಟ್ರೈಲರ್ ನೋಡಿ',
      learnMore: 'ಇನ್ನಷ್ಟು ತಿಳಿಯಿರಿ',
      exploreShow: 'ಶೋವನ್ನು ಅನ್ವೇಷಿಸಿ',
      comingSoon: 'ಶೀಘ್ರದಲ್ಲೇ ಬರಲಿದೆ',
      // About
      aboutTitle: 'ಶೋ ಕುರಿತು',
      aboutHeading: 'ಪ್ರೀತಿ, ತಂತ್ರ ಮತ್ತು ಭಾವನಾತ್ಮಕ ಬುದ್ಧಿವಂತಿಕೆಯ ಧೈರ್ಯಶಾಲಿ ಮಿಶ್ರಣ.',
      aboutText1Rem: ' ಒಂದು ಡೇಟಿಂಗ್ ರಿಯಾಲಿಟಿ ಶೋ, ಎಲ್ಲಿ ಪ್ರತಿ ಸಂಪರ್ಕವು ಬೋರ್ಡ್‌ನಲ್ಲಿ ಒಂದು ಚಲನೆ. ಸ್ಪರ್ಧಿಗಳು ಹೃದಯದ ದುರ್ಬಲತೆ ಮತ್ತು ಮನಸ್ಸಿನ ಆಟಗಳನ್ನು ಸಮತೋಲನ ಮಾಡಬೇಕು, ಜಾಕ್ ಆಫ್ ಹಾರ್ಟ್ಸ್‌ನ ಹೃದಯವನ್ನು ಗೆಲ್ಲಲು ಯಾವಾಗಲೂ ಎರಡು ಹಂತಗಳ ಮುಂದೆ ಇರಬೇಕು.',
      aboutText2Alt: 'ಭಾವನಾತ್ಮಕ ಬುದ್ಧಿವಂತಿಕೆ, ರೋಮ್ಯಾಂಟಿಕ್ ಒತ್ತಡ, ಮತ್ತು ತಂತ್ರದ ಆಟಗಳಿಂದ ತುಂಬಿರುವ ಈ ಶೋವು ನಾಟಕ, আবেগ ಮತ್ತು ಬುದ್ಧಿವಂತ ಹೊಂದಾಣಿಕೆಯನ್ನು ಇಷ್ಟಪಡುವ ವೀಕ್ಷಕರಿಗಾಗಿ ನಿರ್ಮಿಸಲಾಗಿದೆ.',
      aboutTag: 'ಪ್ರೀತಿ. ತಂತ್ರ. ನಾಟಕ.',
      aboutCardTitle: 'ಭಾವನಾತ್ಮಕ ಬುದ್ಧಿವಂತಿಕೆಯು ಮನಸ್ಸಿನ ಆಟಗಳನ್ನು ಭೇಟಿಯಾಗುತ್ತದೆ',
      aboutCardDesc: 'ಆಟಗಾರರು ಕೋಣೆಯ ವಾತಾವರಣವನ್ನು ಓದಬೇಕು, ಉದ್ದೇಶಗಳನ್ನು ಡಿಕೋಡ್ ಮಾಡಬೇಕು, ಮತ್ತು ಹೈ-ಸ್ಟೇಕ್ಸ್ ರೋಮ್ಯಾಂಟಿಕ್ ಯುದ್ಧಭೂಮಿಯಲ್ಲಿ ಪ್ರತಿ ನಡೆಯೂ ಲೆಕ್ಕಕ್ಕೆ ಬರುವಂತೆ ಮಾಡಬೇಕು.',
      showFormat: 'ಶೋ ಸ್ವರೂಪ',
      aboutLi1: 'ಹೃದಯ ತಂತ್ರ ಸವಾಲುಗಳು',
      aboutLi2: 'ಖಾಸಗಿ ಒಪ್ಪಿಗೆಯ ಕ್ಷಣಗಳು',
      aboutLi3: 'ಅನಿರೀಕ್ಷಿತ ಸಂಘಟನೆಗಳು ಮತ್ತು ತಿರುವುಗಳು',
      // Concept
      conceptSub: 'ಸಂಕಲ್ಪ',
      conceptHeading: 'ಡೇಟಿಂಗ್ ಆಟವನ್ನು ಚದುರಂಗ ಮಂಡಳಿಯಂತೆ ಆಡಲಾಗುತ್ತದೆ.',
      conceptDesc: 'ಪ್ರತಿ ನಡೆಯೂ ಒಂದು ಹೇಳಿಕೆ. ಸ್ಪರ್ಧಿಗಳನ್ನು ಚದುರಂಗದ ಕಾಯಿಗಳಂತೆ ಬಿತ್ತರಿಸಲಾಗುತ್ತದೆ — ಕೆಲವರು ತಮ್ಮ ನೈಜ ಉದ್ದೇಶಗಳನ್ನು ಬಹಿರಂಗಪಡಿಸುತ್ತಾರೆ, ಮತ್ತು ಇತರರು ಮರೆಯಾದ ಚೆಕ್ಸ್ ಆಗಿ ನೆರಳಿನಲ್ಲಿ ಅಡಗಿಕೊಳ್ಳುತ್ತಾರೆ.',
      conceptCard1Title: 'ನಿಜವಾದ ಆಟಗಾರರು',
      conceptCard1Desc: 'ತೆರೆದ ಹೃದಯಗಳು ಮತ್ತು ತಂತ್ರದ ಉದ್ದೇಶದಿಂದ ಆಟಕ್ಕೆ ಪ್ರವೇಶಿಸುವ ಧೈರ್ಯಶಾಲಿ ಸ್ಪರ್ಧಿಗಳು. ಅವರು ಪ್ರಣಯ ಮಂಡಳಿಯಲ್ಲಿ ರಾಣಿಯರು, ನೈಟ್‌ಗಳು ಮತ್ತು ಬಿಷಪ್‌ಗಳಂತೆ ಚಲಿಸುತ್ತಾರೆ.',
      conceptCard1Label: 'ತೆರೆದ ಆಟ',
      conceptCard1Tag: 'ಧೈರ್ಯಶಾಲಿಗಳು',
      conceptCard2Title: 'ಚೆಕ್ಸ್',
      conceptCard2Desc: 'ದಂಪತಿಗಳಿಗೆ ಸವಾಲು ಹಾಕುವ ಮತ್ತು ಅನಿರೀಕ್ಷಿತ ಚಲನೆಗಳೊಂದಿಗೆ ಒತ್ತಡವನ್ನು ಸೃಷ್ಟಿಸುವ ಗುಪ್ತ ವಿರೋಧಿಗಳು. ಅವರು ಪ್ರೇಮ ಪಂದ್ಯದಲ್ಲಿ ವೈಲ್ಡ್‌ಕಾರ್ಡ್‌ಗಳು.',
      conceptCard2Label: 'ಗುಪ್ತ ಅಪಾಯ',
      conceptCard2Tag: 'ನೆರಳು',
      // How It Works
      howItWorksTitle: 'ಇದು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ',
      hiwHeading: 'ಪ್ರೀತಿಯ ಪ್ರಯಾಣ, ಮಿಷನ್‌ನಂತೆ ಮ್ಯಾಪ್ ಮಾಡಲಾಗಿದೆ.',
      hiwDesc: 'ಮೊದಲ ಆಡಿಷನ್‌ಗಳಿಂದ ಫಿನಾಲೆಯವರೆಗಿನ ನಾಟಕೀಯ ಅನುಕ್ರಮವನ್ನು ಅನುಸರಿಸಿ.',
      hiwTag1: 'ಇಲ್ಲಿ ಪ್ರಾರಂಭಿಸಿ',
      hiwTag2: 'ಅಂತಿಮ ಚಲನೆ',
      hiwTag3: 'ಮುಂದಿನ ಹಂತ',
      auditions: 'ಆಡಿಷನ್‌ಗಳು',
      auditionsDesc: 'ಪ್ರತಿಭಾವಂತ ಮತ್ತು ಧೈರ್ಯವಂತ ಸ್ಪರ್ಧಾಕಾರರು ಅರೆನಾಗೆ ಪ್ರವೇಶಿಸುತ್ತಾರೆ ಮತ್ತು ಅವರ ಮೊದಲ ಚಲನೆಗಳನ್ನು ಬಹಿರಂಗಪಡಿಸುತ್ತಾರೆ.',
      entry: 'ಪ್ರವೇಶ',
      entryDesc: 'ಕ್ಯಾಸ್ಟ್ ವಿಲ್ಲಾಗೆ ಪ್ರವೇಶಿಸುತ್ತದೆ, ಸಂಘಟನೆಗಳನ್ನು ರಚಿಸುತ್ತದೆ ಮತ್ತು ಮೊದಲ ಪ್ರಭಾವಗಳನ್ನು ರಚಿಸುತ್ತದೆ.',
      tasks: 'ಕಾರ್ಯಗಳು',
      tasksDesc: 'ರೋಮ್ಯಾಂಟಿಕ್ ಮತ್ತು ತಂತ್ರದ ಸವಾಲುಗಳು ಹೃದಯಗಳು ಮತ್ತು ಮನಸ್ಸುಗಳನ್ನು ಪರೀಕ್ಷಿಸುತ್ತವೆ.',
      clues: 'ಸೂಚನೆಗಳು',
      cluesDesc: 'ಮರೆಮಾಡಿದ ಸೂಚನೆಗಳು ರಹಸ್ಯಗಳನ್ನು ಬಹಿರಂಗಪಡಿಸುತ್ತವೆ ಮತ್ತು ಶಕ್ತಿಯನ್ನು ಬದಲಾಯಿಸುತ್ತವೆ.',
      elimination: 'ಎಲಿಮಿನೇಶನ್',
      eliminationDesc: 'ತೀವ್ರತೆಯು ತನ್ನ ಶಿಖರಕ್ಕೆ ತಲುಪಿದಾಗ ಒಬ್ಬ ಆಟಗಾರನನ್ನು ಮನೆಗೆ ಕಳುಹಿಸಲಾಗುತ್ತದೆ.',
      finale: 'ಅಂತಿಮ',
      finaleDesc: 'ಕೊನೆಯ ಚಲನೆಯು ಯಾರು ಪ್ರೇಮ ಮತ್ತು ಕಿರೀಟವನ್ನು ಗೆಲ್ಲುತ್ತಾರೆ ಎಂಬುದನ್ನು ನಿರ್ಧರಿಸುತ್ತದೆ.',
      // Features
      tasksTitle: 'ಕಾರ್ಯಗಳು',
      tasksDesc: 'ಸ್ಪರ್ಧಾಕಾರರು ರಸಾಯನಶಾಸ್ತ್ರ, ತಂತ್ರ ಮತ್ತು ಭಾವನಾತ್ಮಕ ಸ್ವಭಾವವನ್ನು ಪರೀಕ್ಷಿಸುವ ಹೈ-ಎನರ್ಜಿ ಸವಾಲುಗಳಲ್ಲಿ ಸ್ಪರ್ಧಿಸುತ್ತಾರೆ.',
      datesTitle: 'ಡೇಟ್‌ಗಳು',
      datesDesc: 'ರೋಮ್ಯಾಂಸ್ ಥ್ರಿಲ್ಲರ್‌ನ ಅಧ್ಯಾಯಗಳಂತೆ ಹಂಚಿಕೆ ಮಾಡಿದ ಗೌಪ್ಯ ಕ್ಷಣಗಳು, ಪ್ರತಿಯೊಂದೂ ಹೈ ಸ್ಟೇಕ್‌ಗಳೊಂದಿಗೆ.',
      strategyTitle: 'ತಂತ್ರ',
      strategyDesc: 'ಪ್ರತಿ ಚಲನೆಯನ್ನು ಲೆಕ್ಕಹಾಕಲಾಗಿದೆ; ಸಂಘಟನೆಗಳು ರಚನೆಯಾಗುತ್ತವೆ ಮತ್ತು ದ್ರೋಹಗಳು ಚೆಸ್ ಮ್ಯಾಚ್‌ನಂತೆ ನಡೆಯುತ್ತವೆ.',
      immunityTitle: 'ಇಮ್ಯೂನಿಟಿ',
      immunityDesc: 'ಶಕ್ತಿಯುತ ಸವಲತ್ತುಗಳು ಆಟಗಾರರನ್ನು ಎಲಿಮಿನೇಶನ್‌ನಿಂದ ರಕ್ಷಿಸುತ್ತವೆ ಮತ್ತು ಆಟದ ಗತಿಯನ್ನು ಬದಲಾಯಿಸುತ್ತವೆ.',
      // Hosts
      hostSub: 'ನಿಮ್ಮ ಮಾರ್ಗದರ್ಶಕರು',
      hostsTitleAlt: 'ಭೇಟಿ ಮಾಡಿ',
      host1Name: 'ಡೇನಿಯಲ್ ರಿವೆರಾ',
      host1Role: 'ಮಧ್ಯ ಹೋಸ್ಟ್',
      host1Desc: '15 ವರ್ಷಗಳ ಮನರಂಜನಾ ಅನುಭವ ಹೊಂದಿರುವ ಟಿವಿ ನಿರೂಪಕ. ಡೇನಿಯಲ್ ಪ್ರತಿ ಗುಲಾಬಿ ಸಮಾರಂಭಕ್ಕೂ ಬುದ್ಧಿ ಮತ್ತು ನಾಟಕೀಯತೆಯನ್ನು ತರುತ್ತಾರೆ.',
      host2Name: 'ಕ್ಯಾಮಿಲಾ ಸ್ಯಾಂಟೋಸ್',
      host2Role: 'ಸಹ-ಹೋಸ್ಟ್',
      host2Desc: 'ಮಾಜಿ ರಿಲೇಶನ್‌ಶಿಪ್ ಕೋಚ್ ಈಗ ಟಿವಿ ವ್ಯಕ್ತಿತ್ವ. ಕ್ಯಾಮಿಲಾ ಸ್ಪರ್ಧಿಗಳೊಂದಿಗೆ ಆಳವಾಗಿ ಸಂಪರ್ಕ ಹೊಂದಿದ್ದಾಳೆ ಮತ್ತು ಪ್ರೇಮದ ಏರಿಳಿತಗಳ ಮೂಲಕ ಅವರಿಗೆ ಮಾರ್ಗದರ್ಶನ ನೀಡುತ್ತಾಳೆ.',
      // The Almighty
      almightySectionName: 'ದಿ ಆಲ್ಮೈಟಿ',
      invisibleVoice: 'ಅದೃಶ್ಯ ಧ್ವನಿ',
      controlsTheGame: 'ಆಟವನ್ನು ನಿಯಂತ್ರಿಸುತ್ತದೆ',
      almightyDesc: 'ಆಜ್ಞಾಪಿಸುವ ಧ್ವನಿಯೊಂದಿಗೆ ಕಾಣದ ಅಧಿಕಾರಿಯು ಸ್ಪರ್ಧಿಗಳಿಗೆ ಪ್ರತಿ ತಿರುವಿನ ಮೂಲಕ ಮಾರ್ಗದರ್ಶನ ನೀಡುತ್ತಾನೆ. ನೆರಳಿನಿಂದ, ದಿ ಆಲ್ಮೈಟಿಯು ವಿಶಿಷ್ಟ ಸವಾಲುಗಳನ್ನು ನೀಡುತ್ತಾನೆ, ರಹಸ್ಯಗಳನ್ನು ಬಹಿರಂಗಪಡಿಸುತ್ತಾನೆ ಮತ್ತು ಎಂದಿಗೂ ಕಾಣಿಸದೆ ಪ್ರಣಯ ಮತ್ತು ಭವಿಷ್ಯವನ್ನು ರೂಪಿಸುತ್ತಾನೆ.',
      // Elimination & Finale
      elimFinaleSubtitle: 'ಎಲಿಮಿನೇಶನ್ ಮತ್ತು ಫಿನಾಲೆ',
      elimFinaleTitle: 'ಒಂದು ರಹಸ್ಯ ಆಟವನ್ನು ಮುಗಿಸುತ್ತದೆ - ಒಂದು ಒಪ್ಪಿಗೆ ವಿಜೇತನಿಗೆ ಕಿರೀಟ ತೊಡಿಸುತ್ತದೆ.',
      elimFinaleDesc: 'ಮೊದಲು ಚೆಕ್ ಅನ್ನು ಹುಡುಕಿ, ನಂತರ ಯಾರು ಮಂಡಳಿಯಲ್ಲಿ ಬದುಕುತ್ತಾರೆ ಎಂಬುದನ್ನು ನಿರ್ಧರಿಸಲು ಅಂತಿಮ ಒಪ್ಪಿಗೆಯನ್ನು ವೀಕ್ಷಿಸಿ.',
      elimCardTitle: 'ಎಲಿಮಿನೇಶನ್',
      elimCardDesc: 'ಅಡಗಿದ ಚೆಕ್ ಅನ್ನು ಅನ್ವೇಷಿಸಿ, ವಿರೋಧಿಯನ್ನು ಬಹಿರಂಗಪಡಿಸಿ, ಮತ್ತು ಅವರು ಮತ್ತೆ ದಾಳಿ ಮಾಡುವ ಮೊದಲು ಅವರನ್ನು ಮನೆಗೆ ಕಳುಹಿಸಿ.',
      elimCardLabel: 'ಚೆಕ್ ಅನ್ನು ಗುರುತಿಸಿ',
      elimCardTag: 'ಬಹಿರಂಗ',
      finaleCardTitle: 'ಫಿನಾಲೆ',
      finaleCardDesc: 'ಕೊನೆಯ ಒಪ್ಪಿಗೆ ಪೂರ್ಣ ತೂಕದೊಂದಿಗೆ ತಲುಪುತ್ತದೆ - ಸತ್ಯ, ನಂಬಿಕೆ ಮತ್ತು ಅಂತಿಮ ಚಲನೆಯಿಂದ ವಿಜೇತನನ್ನು ನಿರ್ಧರಿಸಲಾಗುತ್ತದೆ.',
      finaleCardLabel: 'ಅಂತಿಮ ಒಪ್ಪಿಗೆ',
      finaleCardTag: 'ಕಿರೀಟ',
      // Footer
      footerTagline: 'ತಂತ್ರದ ಡೇಟಿಂಗ್ ರಿಯಾಲಿಟಿ ಅನುಭವ.',
      copyright: '© 2026 ಚೆಕ್ ಮೇಟ್. ಎಲ್ಲಾ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.',
      // Rules
      rulesTitle: 'ನಿಯಮಗಳು ಮತ್ತು ನಿಯಮಾವಳಿ',
      rulesSubtitle: 'ಚೆಕ್ ಮೇಟ್‌ಗಾಗಿ ಅಧಿಕೃತ ಮಾರ್ಗಸೂಚಿಗಳು',
      // Other
      currentLang: 'ಕನ್ನಡ'
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en', // default language
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;