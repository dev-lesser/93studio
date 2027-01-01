/* Every app on the home page. Add one entry here, plus assets/<id>-icon.png,
   assets/<id>-screen.jpg, a .band-<id> colour in styles.css and
   privacy/<id>.html. */
export type App = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  screenAlt: string;
  /** Set once the listing is public. Until then the card says "Coming soon". */
  appStore?: string;
  googlePlay?: string;
  hasLicenses?: boolean;
};

export const APPS: App[] = [
  {
    id: 'mimamo',
    name: 'Mimamo',
    tagline: 'A fever and medicine log for the whole family.',
    description: 'Record temperatures, symptoms and doses for each family member.',
    screenAlt: 'Mimamo home screen with the last temperature and two medicines',
  },
  {
    id: 'flickward',
    name: 'FlickWard',
    tagline: 'A kana flick typing defense game.',
    description: 'Flick Japanese kana to banish swarms of yokai. Free with ads, for players who already read hiragana.',
    screenAlt: 'FlickWard gameplay with yokai swarms above a 12-key flick keyboard',
    hasLicenses: true,
  },
  {
    id: 'evencheck',
    name: 'Evencheck',
    tagline: 'A checkbook register.',
    description: 'Log checks and deposits and reconcile them against your bank statement.',
    screenAlt: 'Evencheck register showing the checkbook balance and recent payments',
  },
  {
    id: 'wolha',
    name: 'Wolha',
    tagline: 'A daily Saju reading app.',
    description: 'Daily and weekly readings based on your birth date. Available in Korean.',
    screenAlt: 'Wolha screen showing a pixel dog for the birth day pillar',
  },
  {
    id: 'lastx',
    name: 'LASTx',
    tagline: 'An RPN financial and scientific calculator.',
    description: 'TVM, amortization, NPV and IRR on a four-level stack. Pay once, no ads.',
    screenAlt: 'LASTx calculator showing a four-level stack and keypad',
  },
];
