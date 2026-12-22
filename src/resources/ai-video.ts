/**
 * AI video work: the /ai-video page and the AI video CV (/cv/ai-video) both
 * read from here, so the page and the PDF can never disagree.
 *
 * Every claim in this file must be true. Client pieces are labelled as client
 * work; everything else is self-initiated. Videos live on the Higgsfield CDN
 * (web copies, ~1–25 MB each); posters live in /public/images/ai-video.
 */

export type AiVideo = {
  slug: string;
  title: string;
  /** One or two plain sentences: what happens, not how good it is. */
  logline: string;
  /** Who it was for. "Self-initiated" unless it was made for a client. */
  context: string;
  /** Length as shown to the viewer, e.g. "1:29". */
  length: string;
  /** Picture shape, used to size the frame. */
  shape: "scope" | "wide" | "tall" | "portrait";
  src?: string;
  /** YouTube id, for pieces too long to host as a file. */
  youtube?: string;
  poster: string;
  /** Extra public link (Higgsfield page, post). */
  link?: { label: string; href: string };
};

export type AiVideoGroup = {
  id: string;
  title: string;
  description: string;
  videos: AiVideo[];
};

const CDN = "https://d2ol7oe51mr4n9.cloudfront.net/user_3LBf0pqIush5tHAk4WrHvuC0ThG";
const POSTERS = "/images/ai-video";

export const higgsfieldProfile = "https://higgsfield.ai/@aghyadghziel";
export const aiVideoPath = "/ai-video";
export const aiCvPath = "/Aghyad-Ghziel-AI-Video-CV.pdf";
/** Every portfolio video in one Google Drive folder (anyone with the link can view). */
export const driveFolder =
  "https://drive.google.com/drive/folders/1BP3JhPZWK5S1DoVod7m0xKWU01HW-9yx";

export const featuredFilm: AiVideo = {
  slug: "repeat-after-her",
  title: "Repeat After Her",
  logline:
    "A girl vanished in the woods, and every night her laugh comes back. A silent detective finds out who is really making the sound, and what it heard the night she died. No dialogue: the story is told through sound.",
  context: "Short film for the Higgsfield Talent Contest, November 2026",
  length: "7:00",
  shape: "wide",
  youtube: "L8VluSoR-yA",
  poster: `${POSTERS}/repeat-after-her.jpg`,
  link: {
    label: "Higgsfield project page",
    href: "https://higgsfield.ai/@aghyadghziel/projects/repeat-after-her",
  },
};

export const aiVideoGroups: AiVideoGroup[] = [
  {
    id: "ads",
    title: "Ads",
    description:
      "Two client spots, made in Arabic and re-voiced in English for this page, and four short concept ads for beauty and fashion.",
    videos: [
      {
        slug: "nasaq-last-stitch",
        title: "The Last Stitch",
        logline:
          "A launch spot for a Saudi uniform maker: needle, scissors, steam, and a man who walks into the light in a jacket made for him.",
        context: "Client: NASAQ · English version of the Arabic original",
        length: "0:20",
        shape: "tall",
        src: `${CDN}/e3931e16-ef8e-4d4b-8c0f-8cced925b68a.mp4`,
        poster: `${POSTERS}/nasaq-last-stitch.jpg`,
      },
      {
        slug: "lash-wedding",
        title: "Wedding Tonight",
        logline:
          "She oversleeps on the day of the wedding and has one place to go. Hours later, everyone asks who did her lashes.",
        context: "Client: Lash Lines, Riyadh · English version of the Arabic original",
        length: "0:24",
        shape: "tall",
        src: `${CDN}/42d795e8-1ba0-487f-83f8-07aa68b4bc72.mp4`,
        poster: `${POSTERS}/lash-wedding.jpg`,
      },
      {
        slug: "ad-beauty",
        title: "Beauty",
        logline: "A makeup moment built around one laugh.",
        context: "Self-initiated · concept ad",
        length: "0:06",
        shape: "wide",
        src: `${CDN}/a9773354-1a0b-45f2-8383-71b0c28c792d.mp4`,
        poster: `${POSTERS}/ad-beauty.jpg`,
      },
      {
        slug: "ad-abaya",
        title: "Abaya Light",
        logline: "Morning light through an arched window and a walk away from camera.",
        context: "Self-initiated · concept ad",
        length: "0:04",
        shape: "portrait",
        src: `${CDN}/66cbbca2-4665-47cf-aa49-209e269a7730.mp4`,
        poster: `${POSTERS}/ad-abaya.jpg`,
      },
      {
        slug: "ad-shine",
        title: "Shine",
        logline: "A haircare beat: one turn of the head and the light moving through it.",
        context: "Self-initiated · concept ad",
        length: "0:05",
        shape: "portrait",
        src: `${CDN}/73984ce6-159b-429e-a73b-1495b888fcbc.mp4`,
        poster: `${POSTERS}/ad-shine.jpg`,
      },
      {
        slug: "ad-veil",
        title: "The Veil",
        logline: "A black-and-white portrait study in a headscarf.",
        context: "Self-initiated · concept ad",
        length: "0:06",
        shape: "portrait",
        src: `${CDN}/bd0c29ad-c915-4ea0-a13b-67690a97e3b6.mp4`,
        poster: `${POSTERS}/ad-veil.jpg`,
      },
    ],
  },
  {
    id: "anime",
    title: "Anime shorts",
    description:
      "Four action and drama shorts in a hand-drawn anime look, with Japanese dialogue. Made for Higgsfield community challenges in December 2026.",
    videos: [
      {
        slug: "goukaku",
        title: "Goukaku",
        logline:
          "One rule: touch your master once and you pass. On a frozen plain, the lesson turns into a war neither of them will hold back in.",
        context: "Self-initiated · Higgsfield challenge",
        length: "1:29",
        shape: "scope",
        src: `${CDN}/e4a10d04-cb44-45c3-b3c5-fa5a3c25e674.mp4`,
        poster: `${POSTERS}/goukaku.jpg`,
      },
      {
        slug: "wolfsmoke",
        title: "Wolfsmoke",
        logline:
          "Raiders come out of the fog at dawn. One man holds a narrow bridge so his son can climb the cliff and light the beacon.",
        context: "Self-initiated · Higgsfield challenge",
        length: "1:25",
        shape: "scope",
        src: `${CDN}/735ed7b4-8e95-4bc6-a2b2-08f316a6895e.mp4`,
        poster: `${POSTERS}/wolfsmoke.jpg`,
        link: {
          label: "Higgsfield page",
          href: "https://higgsfield.ai/@aghyadghziel/projects/@id__ab0b0c57-d8f4-4266-9234-15874d1ffd82",
        },
      },
      {
        slug: "i-walked",
        title: "I Walked",
        logline:
          "He has never once let her wait at the bus stop. Today he is late, so he runs: through an avenue of autumn ginkgo, past a train, across a river.",
        context: "Self-initiated · Higgsfield challenge",
        length: "1:07",
        shape: "scope",
        src: `${CDN}/9c433656-0af8-4daf-9bc9-642914c74ceb.mp4`,
        poster: `${POSTERS}/i-walked.jpg`,
        link: {
          label: "Higgsfield page",
          href: "https://higgsfield.ai/@aghyadghziel/projects/@id__848fb9e9-d088-4eae-9b5e-5a22bd65dad0",
        },
      },
      {
        slug: "hydraulic-uppercut",
        title: "Hydraulic Uppercut",
        logline:
          "Two excavator operators, one calm and one loud, settle it as a full mecha duel inside a building that is coming down anyway.",
        context: "Self-initiated · Higgsfield challenge",
        length: "1:28",
        shape: "scope",
        src: `${CDN}/6716b445-477c-4849-821d-eb20e23760fe.mp4`,
        poster: `${POSTERS}/hydraulic-uppercut.jpg`,
        link: {
          label: "Higgsfield page",
          href: "https://higgsfield.ai/@aghyadghziel/projects/@id__cbc08b36-851b-4181-ad7b-0f6de43b507c",
        },
      },
    ],
  },
  {
    id: "gameplay",
    title: "AI gameplay",
    description:
      "Game ideas shown as if they were captured from a real build: camera, HUD and player feel included. Useful for pitching a game before anyone writes code.",
    videos: [
      {
        slug: "zombie-gameplay",
        title: "Zombie survival",
        logline:
          "Over-the-shoulder third-person footage of a survivor crossing a ruined city at sunset, with a minimap and objective on screen.",
        context: "Self-initiated · game concept",
        length: "0:30",
        shape: "wide",
        src: `${CDN}/6d176d3e-b03f-4212-8a7e-eca9c06fd861.mp4`,
        poster: `${POSTERS}/zombie-gameplay.jpg`,
      },
      {
        slug: "getaway-piano",
        title: "Getaway Piano",
        logline:
          "A co-op party game: four friends carry a grand piano down a stairwell in first person while shouting over voice chat.",
        context: "Self-initiated · game concept",
        length: "0:30",
        shape: "wide",
        src: `${CDN}/e0bbf97a-0622-417d-931d-a0f951f8aa8f.mp4`,
        poster: `${POSTERS}/getaway-piano.jpg`,
      },
    ],
  },
  {
    id: "shots",
    title: "Single shots",
    description: "One continuous shot, made to test performance and timing inside a locked camera.",
    videos: [
      {
        slug: "channel-surfing",
        title: "Channel Surfing",
        logline: "An old man, his cat and a TV remote, in one unbroken take.",
        context: "Self-initiated · Higgsfield Cinema Studio",
        length: "0:15",
        shape: "tall",
        src: "https://d8j0ntlcm91z4.cloudfront.net/user_3LBf0pqIush5tHAk4WrHvuC0ThG/hf_20261110_181954_0bf40e20-b531-4ef9-b678-ddcc88084b2b.mp4",
        poster: `${POSTERS}/channel-surfing.jpg`,
      },
    ],
  },
];

/** Tools actually used on the work above. */
export const aiVideoTools = [
  {
    title: "Video generation",
    items: ["Seedance", "Kling", "Higgsfield Cinema Studio"],
  },
  {
    title: "Images & characters",
    items: ["Nano Banana Pro", "Seedream", "GPT Image", "Higgsfield Soul"],
  },
  {
    title: "Voice & music",
    items: ["ElevenLabs", "Suno"],
  },
  {
    title: "Edit, motion & 3D",
    items: ["After Effects", "Premiere Pro", "Blender", "Remotion", "Topaz", "ffmpeg"],
  },
];

/** The AI video CV. Experience is written for video roles; dates match the main CV. */
export const aiCv = {
  role: "AI Filmmaker & Video Creator",
  specialty:
    "AI films, ads and animation, end to end: story, shots, generation, voice, sound and edit.",
  profile:
    "I make video with AI from the first idea to the final export: I write the script, plan every shot, build consistent characters and locations, generate the footage, record the voice, design the sound and cut it. Since October 2026 I have produced AI video for paying clients in Saudi Arabia and short films for Higgsfield contests. Before that I spent two years as a full-stack developer, including leading the front end of a platform for fine-tuning and deploying AI image and video models, and five years running a YouTube channel that grew to 49K subscribers.",
  experience: [
    {
      company: "SIMA Studio",
      timeframe: "Jan 2026 — Present",
      role: "Founder · AI Video and Web",
      bullets: [
        "Since October 2026, lead the studio's AI video work for clients: a launch spot and social series for NASAQ (uniforms), ads for Lash Lines (beauty salon), and a monthly AI pet-documentary series for Aleef (vet clinic).",
        "Run the full pipeline: script and storyboard, character and location sheets for consistency, generation in Seedance and Kling, ElevenLabs voice timed to the cut, sound design, and the edit in After Effects.",
        "Deliver every piece in platform formats (Instagram 1080p, TikTok 4K) with captions that match the voice word for word, in Arabic and English.",
        "Write the copy natively in each language rather than translating it, so an English version sounds made in English.",
      ],
    },
    {
      company: "Independent AI filmmaker",
      timeframe: "Nov 2026 — Present",
      role: "Higgsfield creator",
      bullets: [
        "Directed and edited Repeat After Her, a seven-minute wordless mystery for the Higgsfield Talent Contest.",
        "Made four anime shorts (Goukaku, Wolfsmoke, I Walked, Hydraulic Uppercut) for Higgsfield community challenges.",
        "Built AI gameplay concept videos that present a game idea as footage from a real build.",
      ],
    },
    {
      company: "Bagel Labs",
      timeframe: "Jan 2024 — Aug 2025",
      role: "Full-Stack Developer · Frontend Lead",
      bullets: [
        "Led the front end of a SaaS platform for fine-tuning and deploying AI image and video models, including Veo 3 and Flux.",
        "Built the model deployment and fine-tuning workflows with real-time status, and the dataset upload pipeline on AWS.",
      ],
    },
    {
      company: "Alpha Factory",
      timeframe: "Aug 2025 — Dec 2025",
      role: "Full-Stack Developer",
      bullets: [
        "Built a platform connecting influencers with designers and video editors, including upload and storage for large video files.",
      ],
    },
    {
      company: "YouTube",
      timeframe: "Nov 2014 — Oct 2019",
      role: "Content Creator",
      bullets: ["Ran and edited my own channel, which grew to 49K subscribers."],
    },
  ],
};
