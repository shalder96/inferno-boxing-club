import hero from "../assets/images/hero-group-ring.webp";
import ring from "../assets/images/boxing-ring-training.webp";
import stretching from "../assets/images/stretching-session.webp";
import group from "../assets/images/group-training.webp";
import mirror from "../assets/images/mirror-group.webp";
import floor from "../assets/images/boxing-floor.webp";

export const whyItems = [
  {
    number: "01",
    title: "Real Fundamentals",
    text: "Stance, guard, footwork and punch mechanics taught properly from day one — not just a cardio class wearing boxing gloves.",
  },
  {
    number: "02",
    title: "Coach-Guided Sessions",
    text: "Train with coaching on the floor, with technique-focused pad work, bag work and drills.",
  },
  {
    number: "03",
    title: "Fitness Through Boxing",
    text: "Build stamina, strength, coordination and conditioning through boxing-specific training.",
  },
  {
    number: "04",
    title: "Structured Progression",
    text: "Progress from beginner fundamentals toward more technical and demanding boxing work at the right pace.",
  },
  {
    number: "05",
    title: "Open & Inclusive",
    text: "A welcoming training environment for people from different backgrounds, ages and professions.",
  },
  {
    number: "06",
    title: "Built for Whitefield",
    text: "Conveniently located around ITPL, Hoodi, Kundalahalli, Mahadevapura and Brookefield.",
  },
];

export const programs = [
  {
    tag: "Start Here",
    title: "Beginner Boxing",
    description: "For complete beginners — no previous boxing experience required.",
    bullets: ["Stance, guard & footwork basics", "Introductory pad and bag work", "Boxing-focused conditioning"],
    slug: "beginner-boxing",
  },
  {
    tag: "Fitness Focus",
    title: "Fitness Boxing",
    description: "Boxing-based conditioning for stamina, movement and strength.",
    bullets: ["Combination drills", "Bag work for conditioning", "Technique-led fitness"],
    slug: "fitness-boxing",
  },
  {
    tag: "Level Up",
    title: "Advanced Boxing",
    description: "For learners progressing beyond the fundamentals.",
    bullets: ["Combination punching & defense", "Controlled pad work", "Movement & ring craft drills"],
    slug: "advanced-boxing",
  },
];

export const rounds = [
  ["01", "Warm-Up", "Mobility, light cardio and joint preparation to get the body ready to train."],
  ["02", "Conditioning", "Skipping, footwork drills or bodyweight work to develop boxing-specific fitness."],
  ["03", "Fundamentals", "Stance, guard and basic punches, introduced and corrected by a coach."],
  ["04", "Technique Drills", "Combination and defensive drills appropriate to the current training level."],
  ["05", "Pad & Bag Work", "Apply technique under coach guidance on pads or heavy bags."],
  ["06", "Cool-Down", "Stretching and recovery to close the session."],
];

export const trainers = [
  { initials: "MM", name: "Mikel Meitei", role: "Head Coach", bio: "Coach profile and credentials should be verified with the club before publication." },
  { initials: "BS", name: "Bijoy Singh", role: "Assistant Coach", bio: "Coach profile and credentials should be verified with the club before publication." },
  { initials: "S", name: "Sanjit", role: "Coach", bio: "Coach profile and credentials should be verified with the club before publication." },
  { initials: "C", name: "Century", role: "Coach", bio: "Coach profile and credentials should be verified with the club before publication." },
];

export const gallery = [
  { src: hero, alt: "Inferno Boxing Club members and coaches in front of the boxing ring", label: "Members & coaches" },
  { src: ring, alt: "Boxing training inside the ring at Inferno Boxing Club", label: "Ring training" },
  { src: stretching, alt: "Members stretching on the Inferno Boxing Club training floor", label: "Conditioning" },
  { src: group, alt: "Group of Inferno Boxing Club members posing after training", label: "Community" },
  { src: mirror, alt: "Members standing near heavy bags in the boxing club", label: "Training floor" },
  { src: floor, alt: "Heavy bags and training floor at Inferno Boxing Club", label: "Club floor" },
];

export const testimonials = [
  {
    name: "Christopher Divine",
    rating: 5,
    date: "2 months ago",
    text: "I've had a genuinely great experience at Inferno Boxing Club, Hoodi Whitefield, and I can confidently say it's one of the best boxing clubs in Bangalore. The coaches are outstanding and the sessions are energetic, well-structured and motivating.",
  },
  {
    name: "Pavan Gopal Virinchi Motupalli",
    rating: 5,
    date: "2 months ago",
    text: "I was coming off a year of injury and inactivity from combat sports when I joined Inferno. After coming here I rediscovered my confidence and my boxing fundamentals have gotten much better. The coaches are very helpful and the training community made a strong impression.",
  },
];
