// src/data/inviteData.ts

import theme1Song from '../assets/songs/aj sajeya.mp3';
import brideImg from '../assets/bride.jpg';
import groomImg from '../assets/groom.jpg';
import heroImg from '../assets/pic1.jpg';

export const inviteData = {
  // Theme configuration
  themeColor: "#7B1113", // Deep Crimson/Maroon
  accentColor: "#D4AF37", // Gold
  audioUrl: theme1Song, // Background music for the theme
  
  couple: {
    bride: {
      name: "Meera Devi Rajawat",
      parents: "Thakur Amar Singh Rajawat & Thakurain Kamala Devi",
      // Portrait placeholder (vertical, 400x600)
      image: brideImg, 
    },
    groom: {
      name: "Rajveer Singh Rathore",
      parents: "Thakur Pratap Singh Rathore & Thakurain Anjali Devi",
      // Portrait placeholder (vertical, 400x600)
      image: groomImg, 
    },
    hashtag: "#RajveerWedsMeera",
  },

  hero: {
    // Landscape placeholder for the main background (1920x1080)
    mainImage: heroImg, 
    dateText: "05 MAY 2026",
    countdownDate: "2026-05-05T17:00:00", // Used for the countdown timer
  },

  events: [
    {
      id: "mehendi",
      title: "MEHENDI",
      date: "5th May, 2026",
      time: "04:00 PM",
      venueName: "@ Raj Mahal Palace, Jaipur",
      googleMapsUrl: "https://maps.google.com/?q=Raj+Mahal+Palace+Jaipur",
      // Map placeholder (we will replace this with a real embedded map later)
      mapImage: "https://picsum.photos/400/200?random=4" 
    },
    {
      id: "sangeet",
      title: "SANGEET",
      date: "6th May, 2026",
      time: "07:00 PM",
      venueName: "@ City Palace, Jaipur",
      googleMapsUrl: "https://maps.google.com/?q=City+Palace+Jaipur",
      mapImage: "https://picsum.photos/400/200?random=5"
    },
    {
      id: "wedding",
      title: "WEDDING CEREMONY",
      date: "5th May, 2026", // Note: Dates should likely be sequential, adjust as needed
      time: "05:00 PM",
      venueName: "@ Jai Mahal Palace, Jaipur",
      googleMapsUrl: "https://maps.google.com/?q=Jai+Mahal+Palace+Jaipur",
      mapImage: "https://picsum.photos/400/200?random=6"
    }
  ],

  story: {
    text: "From our first meeting to this beautiful moment, every step of our journey has been guided by love, laughter, and the blessings of our families. We cannot wait to begin this new chapter together.",
    familyMessage: "With the divine grace of the Almighty and the joyful hearts of our elders, we cordially invite you to share our happiness and bless the couple as they unite in holy matrimony.",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Placeholder video
  },
};