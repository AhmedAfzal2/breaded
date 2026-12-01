export type Question = {
  prompt: string; // can be img url
  answer: string; // can be img url
  points?: number;
};

export const CATEGORIES: string[][] = [
  ["Texters", "Words in 'Weddings'", "Paintings", "Formula 1", "Astral"],
  ["Before and After", "Animals", "Spill the Tea", "Logos", "'K' in Science"],
];

export const QUESTIONS: Question[][][] = [
  [
    [
      {
        prompt: "/qImages/t1q.png",
        answer: "/qImages/t1a.png",
      },
      {
        prompt: "/qImages/t2q.png",
        answer: "/qImages/t2a.png",
      },
      {
        prompt: "/qImages/t3q.png",
        answer: "/qImages/t3a.png",
      },
      {
        prompt: "/qImages/t4q.png",
        answer: "/qImages/t4a.png",
      },
      {
        prompt: "/qImages/t5q.png",
        answer: "/qImages/t5a.png",
      },
    ],
    [
      {
        prompt:
          "In a famous advertising slogan, this energy drink 'gives you _____'",
        answer: "Wings",
      },
      {
        prompt:
          "This is the craft of fastening pieces of textiles together using a needle and thread",
        answer: "Sewing",
      },
      {
        prompt:
          "This simple machine features a triangular shape that tapers from a wide base to a thin edge",
        answer: "Wedge",
      },
      {
        prompt:
          "This adjective describes something that has been slightly burned along its edges",
        answer: "Singed",
      },
      {
        prompt:
          "This term refers to an intentional plan or arrangement of visual and structural elements created to fulfill a specific purpose",
        answer: "Design",
      },
    ],
    [
      {
        prompt: "/qImages/p1.jpg",
        answer: "Mona Lisa",
      },
      {
        prompt: "/qImages/p2.webp",
        answer: "The Starry Night",
      },
      {
        prompt: "/qImages/p3.jpg",
        answer: "The Last Supper",
      },
      {
        prompt: "/qImages/p4.jpg",
        answer: "Girl with a Pearl Earring",
      },
      {
        prompt: "/qImages/p5.jpg",
        answer: "Arz-O-Samawat",
      },
    ],
    [
      { prompt: "Water", answer: "H²O" },
      { prompt: "Baking soda", answer: "NaHCO³ (Sodium Bicarbonate)" },
      { prompt: "Limestone", answer: "CaCO³ (Calcium Carbonate)" },
      { prompt: "Sand/Quartz", answer: "SiO² (Silicon Dioxide)" },
      { prompt: "Vinegar", answer: "CH³COOH or C²H⁴O² (Acetic Acid)" },
    ],
    [
      {
        prompt:
          "This planet spins on its side due to its abnormal tilt of 98 degrees",
        answer: "Uranus",
      },
      {
        prompt:
          "This naked-eye star could supernova at any moment, causing it to shine as bright as a full moon",
        answer: "Betelgeuse",
      },
      {
        prompt:
          'This satellite galaxy of the Milky Way is currently being stripped of its gas by our own galaxy, creating a trail known as the "Magellanic Stream"',
        answer: "Small Magellanic Cloud or Large Magellanic Cloud",
      },
      {
        prompt:
          "The Veil nebula is an example of this type of nebula, formed through the gas blown out by a star explosion",
        answer: "Supernova Remnant",
      },
      {
        prompt:
          "The supercluster our galaxy belongs to, with ~100000 other galaxies",
        answer: "Laniakea",
      },
    ],
  ],
  [
    [
      {
        prompt:
          "This inbread member is a simple loose piece of cloth worn over the shoulders, upper body, head, or arms for warmth",
        answer: "Danishawl",
      },
      {
        prompt: "This flat, usually green, plant organ is an inbread member",
        answer: "LeAfzal",
      },
      {
        prompt:
          "This American aerospace manufacturer founded by Elon Musk is a Marvel superhero team",
        answer: "SpaceX-Men",
      },
      {
        prompt:
          "This term used to describe an unsaturated hydrocarbon that contains at least one carbon–carbon double bond is a global manufacturer of batteries and lighting products",
        answer: "AlkEnergizer",
      },
      {
        prompt:
          "This American multinational digital communications technology conglomerate and the global technology leader in networking hardware is an appliance used to lower temperatures using evaporation",
        answer: "CISCOoler",
      },
    ],
    [
      {
        prompt:
          "This sea creature can generate a high-shock discharge of up to 600 volts",
        answer: "Electric Eel",
      },
      {
        prompt:
          "Due to its distributed brain and ability to edit its own RNA, this cephalopod is often considered the most alien animal on Earth",
        answer: "Octopus",
      },
      {
        prompt:
          "This animal is famous for producing distinctive cube-shaped poop",
        answer: "Wombat",
      },
      {
        prompt:
          "Responsible for hundreds of thousands of deaths yearly, these animals are statistically the deadliest animals to humans",
        answer: "Mosquitoes",
      },
      {
        prompt:
          "Clocked at speeds over 60 mph, this creature is considered the fastest marine animal",
        answer: "Sailfish",
      },
    ],
    [
      { prompt: "وقت الشاي", answer: "Arabic" },
      { prompt: "د چای وخت", answer: "Pashto" },
      { prompt: "La hora del té", answer: "Spanish" },
      { prompt: "Teezeit", answer: "German" },
      { prompt: "Hora theae", answer: "Latin" },
    ],
    [
      {
        prompt: "/qImages/l1.png",
        answer: "PTCL",
      },
      {
        prompt: "/qImages/l2.png",
        answer: "Vyro",
      },
      {
        prompt: "/qImages/l3.png",
        answer: "Askari Bank",
      },
      {
        prompt: "/qImages/l4.png",
        answer: "Civil Air Aviation",
      },
      {
        prompt: "/qImages/l5.png",
        answer: "Pakistan Steel Mills",
      },
    ],
    [
      {
        prompt: "This type of energy is related to an object's motion",
        answer: "Kinetic Energy",
      },
      {
        prompt:
          "This spherical region of the outer solar system contains a vast population of icy celestial bodies known as ice dwarfs",
        answer: "Kuiper Belt",
      },
      {
        prompt:
          "This is the Neo-Latin name for potassium from which the element derives its chemical symbol",
        answer: "Kalium",
      },
      {
        prompt:
          "This innermost electron shell represents the first principal energy level surrounding an atomic nucleus",
        answer: "K-shell",
      },
      {
        prompt:
          "This term describes a complete set of chromosomes arranged in an organized visual profile",
        answer: "Karyotype",
      },
    ],
  ],
];
