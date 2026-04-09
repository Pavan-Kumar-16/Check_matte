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
      aboutText1: 'CHECK MATE is a dating reality show where every connection is a move on the board. Contestants must balance heartfelt vulnerability with mind games, always staying two steps ahead to win the heart of the Jack of Hearts.',
      aboutText2: 'The show features strategic alliances, romantic challenges, and elimination rounds that test both emotional intelligence and tactical thinking.',
      showFormat: 'Show Format',
      format1: '12 contestants enter the villa',
      format2: 'Weekly challenges and dates',
      format3: 'Strategic eliminations',
      format4: 'Final couple wins love and prize',
      // Concept
      conceptTitle: 'Concept',
      conceptText: 'Love is a game of chess. Every move matters, every decision counts. In CHECK MATE, contestants navigate the complex board of romance with strategy, heart, and cunning.',
      // How It Works
      howItWorksTitle: 'How It Works',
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
      hostsTitle: 'Meet the Hosts',
      host1Name: 'The Strategist',
      host1Role: 'Game Master',
      host1Desc: 'The mastermind behind the chess board, orchestrating every strategic twist.',
      host1Stat: '15 Years',
      host1StatLabel: 'Experience',
      host2Name: 'The Heart',
      host2Role: 'Love Coach',
      host2Desc: 'Guiding contestants through the emotional labyrinth of love and betrayal.',
      host2Stat: '500+',
      host2StatLabel: 'Couples Matched',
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
      aboutText1: 'ಚೆಕ್ ಮೇಟ್ ಒಂದು ಡೇಟಿಂಗ್ ರಿಯಾಲಿಟಿ ಶೋ ಎಲ್ಲಿ ಪ್ರತಿ ಸಂಪರ್ಕವು ಬೋರ್ಡ್‌ನಲ್ಲಿ ಒಂದು ಚಲನೆ. ಸ್ಪರ್ಧಾಕಾರರು ಹೃದಯದ ದುರ್ಬಲತೆ ಮತ್ತು ಮನಸ್ಸಿನ ಆಟಗಳನ್ನು ಸಮತೋಲನ ಮಾಡಬೇಕು, ಜಾಕ್ ಆಫ್ ಹಾರ್ಟ್ಸ್‌ನ ಹೃದಯವನ್ನು ಗೆಲ್ಲಲು ಯಾವಾಗಲೂ ಎರಡು ಹಂತಗಳ ಮುಂದೆ ಇರಬೇಕು.',
      aboutText2: 'ಶೋವು ತಂತ್ರದ ಸಂಘಟನೆಗಳು, ರೋಮ್ಯಾಂಟಿಕ್ ಸವಾಲುಗಳು ಮತ್ತು ಎಲಿಮಿನೇಶನ್ ರೌಂಡ್‌ಗಳನ್ನು ಒಳಗೊಂಡಿದೆ, ಅದು ಭಾವನಾತ್ಮಕ ಬುದ್ಧಿವಂತಿಕೆ ಮತ್ತು ತಂತ್ರದ ಯೋಚನೆಯನ್ನು ಪರೀಕ್ಷಿಸುತ್ತದೆ.',
      showFormat: 'ಶೋ ಸ್ವರೂಪ',
      format1: '12 ಸ್ಪರ್ಧಾಕಾರರು ವಿಲ್ಲಾಗೆ ಪ್ರವೇಶಿಸುತ್ತಾರೆ',
      format2: 'ಸಾಪ್ತಾಹಿಕ ಸವಾಲುಗಳು ಮತ್ತು ಡೇಟ್‌ಗಳು',
      format3: 'ತಂತ್ರದ ಎಲಿಮಿನೇಶನ್‌ಗಳು',
      format4: 'ಅಂತಿಮ ಜೋಡಿ ಪ್ರೇಮ ಮತ್ತು ಬಹುಮಾನವನ್ನು ಗೆಲ್ಲುತ್ತದೆ',
      // Concept
      conceptTitle: 'ಸಂಕಲ್ಪ',
      conceptText: 'ಪ್ರೇಮವು ಚೆಸ್‌ನ ಆಟ. ಪ್ರತಿ ಚಲನೆ ಮುಖ್ಯ, ಪ್ರತಿ ನಿರ್ಧಾರ ಮುಖ್ಯ. ಚೆಕ್ ಮೇಟ್‌ನಲ್ಲಿ, ಸ್ಪರ್ಧಾಕಾರರು ತಂತ್ರ, ಹೃದಯ ಮತ್ತು ಚಾತುರ್ಯದೊಂದಿಗೆ ರೋಮ್ಯಾಂಸ್‌ನ ಸಂಕೀರ್ಣ ಬೋರ್ಡ್ ಅನ್ನು ನ್ಯಾವಿಗೇಟ್ ಮಾಡುತ್ತಾರೆ.',
      // How It Works
      howItWorksTitle: 'ಇದು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ',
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
      hostsTitle: 'ಹೋಸ್ಟ್‌ಗಳನ್ನು ಭೇಟಿ ಮಾಡಿ',
      host1Name: 'ದಿ ಸ್ಟ್ರಾಟೆಜಿಸ್ಟ್',
      host1Role: 'ಗೇಮ್ ಮಾಸ್ಟರ್',
      host1Desc: 'ಚೆಸ್ ಬೋರ್ಡ್ ಹಿಂದಿನ ಮಾಸ್ಟರ್‌ಮೈಂಡ್, ಪ್ರತಿ ತಂತ್ರದ ಟ್ವಿಸ್ಟ್ ಅನ್ನು ಆರ್ಕೆಸ್ಟ್ರೇಟ್ ಮಾಡುತ್ತಾನೆ.',
      host1Stat: '15 ವರ್ಷಗಳು',
      host1StatLabel: 'ಅನುಭವ',
      host2Name: 'ದಿ ಹಾರ್ಟ್',
      host2Role: 'ಲವ್ ಕೋಚ್',
      host2Desc: 'ಪ್ರೇಮ ಮತ್ತು ದ್ರೋಹದ ಭಾವನಾತ್ಮಕ ಲ್ಯಾಬಿರಿಂಥ್ ಮೂಲಕ ಸ್ಪರ್ಧಾಕಾರರನ್ನು ಮಾರ್ಗದರ್ಶನ ಮಾಡುತ್ತಾನೆ.',
      host2Stat: '500+',
      host2StatLabel: 'ಜೋಡಿಗಳು ಹೊಂದಿಸಲಾಗಿದೆ',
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