/**
 * The clinic writes a word-final ya as «ى» (فى، على، حديثى) everywhere (Hagar, 30 Nov 2026).
 * finalYa applies that to any text; fold makes search ignore the difference, so «في» still finds «فى».
 */
const FINAL_YA = /(?<=[ء-يـ])ي(?![ء-يـً-ْٰ])/g

export const finalYa = (s: string) => s.replace(FINAL_YA, 'ى')

export const fold = (s: string) => s.toLowerCase().replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي')
