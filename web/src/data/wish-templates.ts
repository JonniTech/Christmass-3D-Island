import type { Language, WishTheme } from "@/types";

export interface WishTemplate {
  theme: WishTheme;
  label: { en: string; sw: string };
  emoji: string;
  accentColor: string;
  messages: {
    en: string[];
    sw: string[];
  };
}

export const WISH_TEMPLATES: Record<WishTheme, WishTemplate> = {
  general: {
    theme: "general",
    label: { en: "General Christmas", sw: "Krismasi ya Kawaida" },
    emoji: "🎄",
    accentColor: "#A9232D",
    messages: {
      en: [
        "Wishing you a magical Christmas filled with warmth, joy, laughter, and unforgettable moments with the people you love most!",
        "May the sparkle of Christmas Island brighten your heart and bring peace, prosperity, and endless smiles into the New Year.",
      ],
      sw: [
        "Nakutakia Krismasi yenye furaha tele, amani, upendo na kumbukumbu nzuri pamoja na wapendwa wako!",
        "Mwangaza wa sikukuu ya Krismasi ulete baraka, mafanikio na tabasamu nyingi katika Mwaka Mpya.",
      ],
    },
  },
  romantic: {
    theme: "romantic",
    label: { en: "Romantic Christmas", sw: "Krismasi ya Kimapenzi" },
    emoji: "❤️",
    accentColor: "#C81E3A",
    messages: {
      en: [
        "All I want for Christmas is every cozy winter night with you. Thank you for being the brightest gift in my life. Merry Christmas, my love!",
        "Under the starry sky of Christmas Island, my warmest wish is for us to share a lifetime of love, joy, and magical holidays together.",
      ],
      sw: [
        "Zawadi bora zaidi maishani mwangu ni wewe. Asante kwa kuujaza moyo wangu furaha kila siku. Heri ya Krismasi mpenzi wangu!",
        "Chini ya nyota za usiku huu wa Krismasi, ombi langu kuu ni tuendelee kushiriki upendo na furaha milele. Nakupenda sana!",
      ],
    },
  },
  family: {
    theme: "family",
    label: { en: "Family Christmas", sw: "Krismasi ya Familia" },
    emoji: "🏠",
    accentColor: "#123C2D",
    messages: {
      en: [
        "Home is wherever our family gathers. Wishing you a cozy, blessed Christmas filled with laughter around the fireplace and love that lasts all year!",
        "Grateful every day for our wonderful family. May this Christmas bring health, warmth, and abundant blessings to our home.",
      ],
      sw: [
        "Familia ni baraka kubwa kuliko zote. Nakutakia Krismasi yenye joto la upendo, vicheko na baraka nyingi nyumbani kwetu!",
        "Namshukuru Mungu kila siku kwa familia yetu nzuri. Krismasi hii ilete afya njema, amani na furaha tele kwetu sote.",
      ],
    },
  },
  friends: {
    theme: "friends",
    label: { en: "Friends & Besties", sw: "Marafiki na Besties" },
    emoji: "✨",
    accentColor: "#E8B85C",
    messages: {
      en: [
        "Cheers to another amazing year of friendship, adventures, and endless laughs! Have the merriest Christmas ever, my friend!",
        "Friends like you make every season feel like Christmas magic. Wishing you good vibes, great food, and big wins ahead!",
      ],
      sw: [
        "Hongera kwa mwaka mwingine mzuri wa urafiki, vicheko na kumbukumbu za kipekee! Uwe na Krismasi njema sana rafiki yangu!",
        "Marafiki kama wewe hufanya maisha yawe matamu zaidi. Nakutakia sikukuu njema yenye furaha na mafanikio makubwa!",
      ],
    },
  },
  funny: {
    theme: "funny",
    label: { en: "Funny Christmas", sw: "Krismasi ya Ucheshi" },
    emoji: "🎅",
    accentColor: "#B45309",
    messages: {
      en: [
        "I told Santa you were nice this year... okay fine, I had to negotiate a little, but your gift is still on the sleigh! Merry Christmas!",
        "May your Christmas plate be fuller than Santa's sleigh and your holiday naps be completely uninterrupted!",
      ],
      sw: [
        "Nilimwambia Santa umekuwa mtu mzuri mwaka huu... sawa ilibidi nibembeleze kidogo, ila zawadi yako bado ipo kwenye sleigh! Heri ya Krismasi!",
        "Sahani yako ya pilau ya Krismasi ijae kuliko sleigh ya Santa, na usingizi wako wa sikukuu usisumbuliwe na yeyote!",
      ],
    },
  },
  professional: {
    theme: "professional",
    label: { en: "Professional Christmas", sw: "Krismasi ya Kikazi" },
    emoji: "🌟",
    accentColor: "#17283D",
    messages: {
      en: [
        "Warmest Season's Greetings! Thank you for your collaboration and support throughout the year. Wishing you a restful holiday and a prosperous New Year.",
        "May this festive season bring you renewed energy, meaningful milestones, and continued success in the coming year. Merry Christmas!",
      ],
      sw: [
        "Salamu njema za msimu wa sikukuu! Asante kwa ushirikiano wako mzuri mwaka mzima. Nakutakia mapumziko mema na Mwaka Mpya wenye mafanikio.",
        "Msimu huu wa Krismasi ukuletee nguvu mpya, ubunifu na mafanikio makubwa zaidi katika mwaka ujao. Heri ya Krismasi!",
      ],
    },
  },
};

export const WISH_THEME_LIST = Object.values(WISH_TEMPLATES);

export function getDefaultTemplateMessage(
  theme: WishTheme,
  lang: Language = "en"
): string {
  const tpl = WISH_TEMPLATES[theme] ?? WISH_TEMPLATES.general;
  return tpl.messages[lang][0];
}
