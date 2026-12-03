export const conferenceSchedule = [
  {
    id: "opening",
    date: "Wednesday, December 9th",
    badge: "Day 1",
    dayCount: 1,
    sessions: [
      { time: "5:00 PM", title: "Opening Ceremony & Worship", type: "Evening Session" },
    ],
  },
  {
    id: "main",
    date: "Thursday 10th – Friday 11th",
    badge: "Days 2 – 3",
    dayCount: 2,
    sessions: [
      { time: "9:00 AM", title: "Morning Session — Spirit-inspired Teachings", type: "Morning" },
      { time: "4:00 PM", title: "Evening Session — Impartation & Encounters", type: "Evening" },
    ],
  },
  {
    id: "saturday",
    date: "Saturday, December 12th",
    badge: "Day 4",
    dayCount: 1,
    sessions: [
      { time: "9:00 AM", title: "Morning Session — Spirit-inspired Teachings", type: "Morning" },
      { time: "1:00 PM", title: "Afternoon Session — Whole Conversations", type: "Afternoon" },
      { time: "4:00 PM", title: "Evening Session — Impartation & Encounters", type: "Evening" },
    ],
  },
  {
    id: "finale",
    date: "Sunday, December 13th",
    badge: "Day 5",
    dayCount: 1,
    sessions: [
      { time: "9:00 AM", title: "Grand Finale & Commissioning Service", type: "Morning Session" },
    ],
  },
];

export const totalConferenceSessions = conferenceSchedule.reduce(
  (total, day) => total + day.sessions.length * day.dayCount,
  0,
);