/**
 * wedding-data.js — Customer-facing editable data layer for wax-seal-royale
 * Edit this file to update couple names, dates, invitation note, venues, and media.
 */

window.WEDDING_DATA = {
  couple: {
    groom: "Mohammed Omer Khan",
    groomParents: "S/o. Mrs. & Mr. Mohammed Firasat Ali Khan",
    bride: "Nisar Fatima",
    brideParents: "D/o. Mrs. & Mr. Mohammed Abdul Gaffar",
    heroTitle: "Wedding Invitation",
  },

  quranVerse: {
    arabic: "وَخَلَقْنَاكُمْ أَزْوَاجًا",
    translation: 'And "we created you in pairs" Surah An-Naba, verse 8 (Quran 78:8).',
  },

  invitation: {
    bismillahEnglish: "In the name of Allah the most beneficent and most merciful",
    inviteLine: "We together with our families invite you to our wedding",
  },

  wedding: {
    nikahPrompt: "Nikah ceremony In Sha Allah on",
    nikahTapLabel: "Scratch to reveal the date",
    nikahDateLabel: "10th January, 2027",
    nikahDateISO: "2027-01-10T18:00:00+05:30",
    receptionDateLabel: "13th January, 2027",
    receptionDateISO: "2027-01-13T19:00:00+05:30",
  },

  venues: {
    nikah: {
      heading: "Venues",
      eventLabel: "Nikah",
      name: "R9 Convention",
      address: "beside Geetha Hyundai, Shamshabad, Rangareddy",
      mapsUrl: "https://share.google/FT8qqZ4mgthc3GMMe",
      image: "./editable/assets/r9-convention.jpg",
    },
    reception: {
      heading: "Reception",
      dateLabel: "13th January, 2027",
      eventLabel: "Reception",
      name: "Empire Palace",
      address: "pillar no 71, opp. mir alam filter, Shastripuram Colony, Tad Bun, Hyderabad",
      mapsUrl: "https://share.google/oSvlcKGrinRBP7ehJ",
      image: "./editable/assets/empire-palace.jpg",
    },
  },

  details: {
    blessingQuote: '"As we start this next chapter, your presence and blessings \uD83E\uDD32 are the greatest gift we could receive."',
  },

  media: {
    overlayImage: "./editable/assets/ChatGPT Image Jun 23, 2026, 04_40_29 PM.png",
    sealVideo: "./editable/assets/1782224012851.mp4",
    heroVideo: "./editable/assets/Swans2.mov",
    audio: "./editable/assets/Einaudi_ Divenire (1) (1).mp3",
  },
};
