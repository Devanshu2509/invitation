// src/data/inviteData.ts

import weddingSong from '../assets/songs/aj sajeya.mp3';
import brideImg from '../assets/bride.jpg';
import groomImg from '../assets/groom.jpg';
import heroImg from '../assets/pic1.jpg';

// Placeholder for reception song - in a real app, you'd add a second MP3
const receptionSong = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3";

export const weddingData = {
  themeColor: "#7B1113",
  accentColor: "#D4AF37",
  audioUrl: weddingSong,
  couple: {
    bride: {
      name: "Meera Devi Rajawat",
      parents: "Thakur Amar Singh Rajawat & Thakurain Kamala Devi",
      image: brideImg, 
    },
    groom: {
      name: "Rajveer Singh Rathore",
      parents: "Thakur Pratap Singh Rathore & Thakurain Anjali Devi",
      image: groomImg, 
    },
    hashtag: "#RajveerWedsMeera",
  },
  hero: {
    mainImage: heroImg, 
    dateText: "05 MAY 2026",
    countdownDate: "2026-05-05T17:00:00",
  },
  events: [
    {
      id: "mehendi",
      title: "MEHENDI",
      date: "5th May, 2026",
      time: "04:00 PM",
      venueName: "@ Raj Mahal Palace, Jaipur",
      googleMapsUrl: "https://maps.google.com/?q=Raj+Mahal+Palace+Jaipur",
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
      date: "7th May, 2026",
      time: "05:00 PM",
      venueName: "@ Jai Mahal Palace, Jaipur",
      googleMapsUrl: "https://maps.google.com/?q=Jai+Mahal+Palace+Jaipur",
      mapImage: "https://picsum.photos/400/200?random=6"
    }
  ],
  story: {
    text: "From our first meeting to this beautiful moment, every step of our journey has been guided by love, laughter, and the blessings of our families.",
    familyMessage: "We cordially invite you to share our happiness and bless the couple as they unite in holy matrimony.",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  },
};

export const receptionData = {
  themeColor: "#1A2A6C", // Deep Blue for reception
  accentColor: "#FDBB2D", // Silver/Gold accent
  audioUrl: receptionSong,
  couple: {
    bride: {
      name: "Meera Devi Rajawat",
      parents: "Thakur Amar Singh Rajawat & Thakurain Kamala Devi",
      image: brideImg, 
    },
    groom: {
      name: "Rajveer Singh Rathore",
      parents: "Thakur Pratap Singh Rathore & Thakurain Anjali Devi",
      image: groomImg, 
    },
    hashtag: "#RajveerMeeraReception",
  },
  hero: {
    mainImage: heroImg, 
    dateText: "08 MAY 2026",
    countdownDate: "2026-05-08T19:00:00",
  },
  events: [
    {
      id: "reception",
      title: "GRAND RECEPTION",
      date: "8th May, 2026",
      time: "07:30 PM",
      venueName: "@ Rambagh Palace, Jaipur",
      googleMapsUrl: "https://maps.google.com/?q=Rambagh+Palace+Jaipur",
      mapImage: "https://picsum.photos/400/200?random=7"
    }
  ],
  story: {
    text: "Join us for an evening of celebration, music, and dance as we host our Grand Reception.",
    familyMessage: "We look forward to your presence to make this evening even more special.",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  },
};