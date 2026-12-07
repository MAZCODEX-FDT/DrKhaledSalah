import type { L } from '../lib/i18n'

/**
 * Seed copy for the "After circumcision" home-care page and its printable sheet (Dec 2026).
 * Taken from the printed aftercare sheet built from the doctor's batch-1 answers (R11, R16, reply 37, school return).
 * Still needs the doctor's final sign-off (Dashboard → Website → After circumcision).
 * The LAST section is the "call us straight away" list and is shown highlighted.
 * Rules: final ى, no promises of results, no exclamation marks.
 */
export const aftercareSeed: { title: L; items: L }[] = [
  {
    title: { ar: 'أول يوم', en: 'The first day' },
    items: {
      ar: 'تورم بسيط ونقط دم خفيفة على الحفاضة حاجة طبيعية\nالطفل ممكن يكون متضايق شوية أول يوم\nالمسكن فى مواعيده بيفرق معاه',
      en: 'Mild swelling and a few light spots of blood on the nappy are normal\nThe child may be a little unsettled on the first day\nGiving the pain relief on time makes a real difference',
    },
  },
  {
    title: { ar: 'الحفاضة والكريم', en: 'Nappy and cream' },
    items: {
      ar: 'الحفاضة بتتلبس عادى\nالكريم أو المرهم اللى فى الروشتة بيتحط حوالين الجرح مع كل تغيير، عشان الجرح ما يلزقش\nغيّروا الحفاضة كتير',
      en: 'The nappy goes on as usual\nPut the cream or ointment from the prescription around the wound at every change, so it does not stick\nChange the nappy often',
    },
  },
  {
    title: { ar: 'الحمّام', en: 'Bathing' },
    items: {
      ar: 'الشاور مسموح من أول يوم\nمية دافية من غير صابون على مكان الجرح\nبعدها نشّفوا بالراحة بفوطة نضيفة',
      en: 'A shower is allowed from the first day\nWarm water, with no soap on the wound\nThen pat dry gently with a clean towel',
    },
  },
  {
    title: { ar: 'المسكن والأدوية', en: 'Pain relief and medicines' },
    items: {
      ar: 'المسكن بياخده فى مواعيده زى ما هو مكتوب\nمضاد التورم والالتهاب بالجرعات اللى فى الروشتة بالظبط',
      en: 'Give the pain relief on time, exactly as written\nGive the anti-swelling medicine in the exact doses on the prescription',
    },
  },
  {
    title: { ar: 'الطبقة الصفرا', en: 'The yellow layer' },
    items: {
      ar: 'من تانى يوم بتظهر طبقة صفرا أو بيضا رطبة حوالين رأس العضو\nدى جزء طبيعى من الالتئام، مش صديد\nما تحاولوش تشيلوها',
      en: 'From the second day a moist yellow or white layer appears around the tip\nThis is a normal part of healing, not pus\nDo not try to remove it',
    },
  },
  {
    title: { ar: 'الحضانة واللعب', en: 'Nursery and play' },
    items: {
      ar: 'الجرح بيلم فى حوالى أسبوع\nالرجوع للحضانة أو المدرسة واللعب العادى بعد أسبوعين',
      en: 'The wound heals in about a week\nBack to nursery or school, and normal play, after two weeks',
    },
  },
  {
    title: { ar: 'كلّمونا فورًا لو لاحظتوا', en: 'Call us straight away if you notice' },
    items: {
      ar: 'نزيف بيملا الحفاضة، أو مش بيقف بضغط خفيف 10 دقايق\nالطفل ما عملش حمام (بيبى) خلال 8 ساعات\nعياط كتير جدًا عن الطبيعى ومش بيرتاح بالمسكن\nتورم شديد بيمنع الكريم يوصل للجرح، أو لونه غامق\nسخونية عالية\nوفى أى حالة طوارئ برّه مواعيد العيادة، روحوا أقرب طوارئ على طول',
      en: 'Bleeding that soaks the nappy, or does not stop with 10 minutes of gentle pressure\nThe child has not passed urine within 8 hours\nCrying far more than usual that pain relief does not settle\nSevere swelling that stops the cream reaching the wound, or a dark colour\nA high fever\nIn any emergency outside clinic hours, go to the nearest emergency department straight away',
    },
  },
]
