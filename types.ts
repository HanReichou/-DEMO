export enum AppScreen {
  LANDING = 'LANDING',
  DRAWING = 'DRAWING',
  RESULT = 'RESULT',
  COUPON = 'COUPON'
}

export enum FortuneLevel {
  DAIKICHI = '大吉', // Great Blessing
  CHUKICHI = '中吉', // Middle Blessing
  SHOKICHI = '小吉', // Small Blessing
  SUEKICHI = '末吉', // Ending Blessing (Future Luck)
}

export interface FortuneResult {
  level: FortuneLevel;
  message: string;
  luckyItem: string;
}

export interface Coupon {
  code: string;
  discount: string;
}

export interface LiffState {
  isInitialized: boolean;
  isLoggedIn: boolean;
  error: string | null;
}

declare global {
  interface Window {
    liff: any;
  }
}