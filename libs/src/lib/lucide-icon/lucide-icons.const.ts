export enum LucideIconSize {
  XX_SMALL = 16,
  X_SMALL = 20,
  DEFAULT = 24,
  MEDIUM = 32,
  LARGE = 40,
  X_LARGE = 48,
  XX_LARGE = 56,
  XXX_LARGE = 64,
}

export const LucideStrokeWidth: Record<LucideIconSize, number> = {
  [LucideIconSize.XX_SMALL]: 1,
  [LucideIconSize.X_SMALL]: 1.25,
  [LucideIconSize.DEFAULT]: 1.5,
  [LucideIconSize.MEDIUM]: 1.75,
  [LucideIconSize.LARGE]: 2,
  [LucideIconSize.X_LARGE]: 2.25,
  [LucideIconSize.XX_LARGE]: 2.5,
  [LucideIconSize.XXX_LARGE]: 2.75,
};

export enum LucideIcons {
  CIRCLE_CHECK_BIG = 'circle-check-big',
  GRADUATION_CAP = 'graduation-cap',
  BOOK_OPEN_CHECK = 'book-open-check',
  MAP_PIN_HOUSE = 'map-pin-house',
  SEND = 'send',
  MAIL_OPEN = 'mail-open',
  CONTACT_ROUND = 'contact-round',
  GIT_GRAPH = 'git-graph',
  HEADSET = 'headset',
  PHONE = 'phone',
}
