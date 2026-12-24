import type { L } from '../lib/i18n'

/**
 * Seed copy for the About page, Contact page and FAQ categories (Nov 2026).
 * Items marked "to confirm" are placeholders: replace them from Dashboard → Website content.
 */

export const doctorExtra = {
  quote: {
    ar: 'بنشرح قبل ما نبدأ، لأن الأهل اللى بيفهموا بيقرروا وهم مطمّنين.',
    en: 'We explain before we begin, because parents who understand decide with peace of mind.',
  } as L,
  story: {
    ar: 'د. خالد صلاح أستاذ جراحة الأطفال وحديثى الولادة بجامعة القاهرة، فى قسم جراحة الأطفال بمستشفيات قصر العينى ومستشفى الأطفال التخصصى بجامعة القاهرة، وعنده 17 سنة خبرة وأكتر من 1500 عملية متقدمة. خد الماجستير فى الجراحة العامة والدكتوراه فى جراحة الأطفال من جامعة القاهرة، وليه أكتر من 30 بحث منشور فى مجلات علمية متخصصة، أغلبها عن الإحليل السفلى، والفتق الإربى بالمنظار، وتشوهات الشرج الخلقية، والشفة الأرنبية.\n\nخبرته بتغطى عمليات الأطفال اليومية زى الطهارة والفتق والخصية المعلقة، لحد أدق العمليات: جراحات المناظير لحديثى الولادة (البطن والصدر)، وإصلاح الإحليل السفلى البسيط والمعقد على مراحل، وعمليات هيرشسبرنج بالمنظار ومن فتحة الشرج، وانسداد المرىء واستبداله، والشفة الأرنبية وسقف الحلق. وبيدرّب جرّاحين الأطفال فى الجامعة: أشرف على رسائل ماجستير ودكتوراه، ودرّب أكتر من 30 جرّاح، وكان محاضر فى كورس عملى للإحليل السفلى بجامعة القاهرة.\n\nبيستقبل الأهالى فى التجمع الخامس والجيزة. من أول كشف لحد آخر متابعة، الدكتور بنفسه اللى بيشرح الحالة ويجاوب على كل سؤال، وقناته على يوتيوب بقت مرجع لآلاف الأهالى اللى بيدوّروا على شرح واضح قبل أى عملية. الفكرة بسيطة: كل أب وأم من حقهم يفهموا إيه اللى هيحصل لطفلهم، وليه، وإزاى، عشان كده كل كشف بيخلص بورقة مكتوبة فيها الخطوات والتخدير والميعاد.',
    en: 'Dr. Khaled Salah is Professor of Pediatric and Neonatal Surgery at Cairo University, in the Pediatric Surgery Department of Kasr Al Ainy and Cairo University Specialized Children\'s Hospital, with 17 years of experience and more than 1,500 advanced operations. He earned his master\'s in general surgery and his doctorate (MD) in pediatric surgery at Cairo University, and has published more than 30 papers in specialist journals, mostly on hypospadias, laparoscopic inguinal hernia repair, anorectal malformations and cleft lip.\n\nHis work covers everyday children\'s operations such as circumcision, hernias and undescended testis, up to the most delicate cases: laparoscopic and thoracoscopic surgery in newborns, simple to complex staged hypospadias repair, laparoscopic and transanal Hirschsprung surgery, esophageal atresia and esophageal replacement, and cleft lip and palate. He also trains pediatric surgeons at the university: he has supervised MD and MSc theses, trained more than 30 surgeons, and taught a hands-on hypospadias course at Cairo University.\n\nHe sees families in New Cairo and Giza. From the first consultation to the last follow-up, the doctor personally explains the case and answers every question, and his YouTube channel has become a reference for thousands of parents looking for a clear explanation before any operation. The idea is simple: every parent has the right to understand what will happen to their child, why, and how. That is why every consultation ends with a written sheet of steps, anesthesia and date.',
  } as L,
  values: [
    { t: { ar: 'بنشرح قبل ما نبدأ', en: 'We explain before we begin' }, d: { ar: 'كل كشف بيخرج بورقة مكتوبة: الخطوات والتخدير والتكلفة والميعاد.', en: 'Every consultation ends with a written sheet: steps, anesthesia, cost and date.' } },
    { t: { ar: 'كل حالة ليها خطتها', en: 'Every case has its own plan' }, d: { ar: 'مفيش حلول جاهزة. الخطة بتتبنى على حالة طفلك وأسئلتك.', en: 'No off-the-shelf answers. The plan is built around your child and your questions.' } },
    { t: { ar: 'الدكتور بنفسه', en: 'The doctor, personally' }, d: { ar: 'من أول كشف لحد آخر متابعة، نفس الدكتور.', en: 'From the first consultation to the last follow-up, the same doctor.' } },
    { t: { ar: 'قريبين منك', en: 'Close to you' }, d: { ar: 'فرع فى التجمع الخامس وفرع فى الجيزة، ونفس الدكتور فى الاتنين.', en: 'A branch in the Fifth Settlement and one in Giza, with the same doctor at both.' } },
  ] as { t: L; d: L }[],
  timeline: [
    { year: '2013', t: { ar: 'ماجستير الجراحة العامة', en: 'Master\'s in General Surgery' }, d: { ar: 'كلية الطب، جامعة القاهرة', en: 'Faculty of Medicine, Cairo University' } },
    { year: '2016–2026', t: { ar: 'أكتر من 30 بحث علمى منشور', en: 'More than 30 published papers' }, d: { ar: 'فى الإحليل السفلى، والفتق الإربى بالمنظار، وتشوهات الشرج الخلقية، والشفة الأرنبية', en: 'On hypospadias, laparoscopic inguinal hernia repair, anorectal malformations and cleft lip' } },
    { year: '2017', t: { ar: 'الدكتوراه فى جراحة الأطفال (MD)', en: 'Doctorate (MD) in Pediatric Surgery' }, d: { ar: 'كلية الطب، جامعة القاهرة (قصر العينى)', en: 'Faculty of Medicine, Cairo University (Kasr Al Ainy)' } },
    { year: '2018', t: { ar: 'مدرس جراحة الأطفال بجامعة القاهرة', en: 'Lecturer of Pediatric Surgery, Cairo University' }, d: { ar: 'تدريب الجراحين على عمليات الفتق والزايدة بالمنظار، وإصلاح الإحليل السفلى المعقد', en: 'Training surgeons in laparoscopic hernia and appendix surgery, and complex hypospadias repair' } },
    { year: '2021', t: { ar: 'محاضر كورس الإحليل السفلى العملى', en: 'Instructor, hands-on hypospadias course' }, d: { ar: 'كورس 3 أيام بجامعة القاهرة، بتدريب عملى وعمليات مباشرة', en: 'A 3-day course at Cairo University with hands-on training and live surgery' } },
    { year: '2023–2026', t: { ar: 'استشارى جراحة الأطفال وحديثى الولادة', en: 'Consultant Pediatric & Neonatal Surgeon' }, d: { ar: 'مستشفيات المانع بالسعودية: جراحات حديثى الولادة الدقيقة بمناظير البطن والصدر', en: 'Almana Hospitals, Saudi Arabia: complex neonatal surgery with laparoscopy and thoracoscopy' } },
    { year: '—', t: { ar: 'أستاذ جراحة الأطفال وحديثى الولادة بجامعة القاهرة', en: 'Professor of Pediatric & Neonatal Surgery, Cairo University' }, d: { ar: 'والعيادات فى التجمع الخامس والجيزة', en: 'And clinics in New Cairo and Giza' } },
  ] as { year: string; t: L; d: L }[],
}

export type SocialPlatform = 'facebook' | 'instagram' | 'youtube' | 'tiktok' | 'whatsapp' | 'google' | 'x' | 'linkedin' | 'other'

export const contactSeed = {
  email: 'info@drkhaledsalahclinic.com', // hidden until this mailbox exists (see showEmail in lib/content.ts)
  website: 'drkhaledsalahclinic.com',
  whatsapp: '201500380387',        // Settlement branch
  socials: [
    { platform: 'youtube' as SocialPlatform, label: 'YouTube', url: 'https://www.youtube.com/channel/UCmHqUf0vI7lohE_7NbLd3DA' },
    { platform: 'facebook' as SocialPlatform, label: 'Facebook', url: 'https://www.facebook.com/share/1JH4BYJ7x3/' },
    { platform: 'instagram' as SocialPlatform, label: 'Instagram', url: 'https://www.instagram.com/dr_khaled_salah_kids_surgeon/' },
    { platform: 'tiktok' as SocialPlatform, label: 'TikTok', url: 'https://www.tiktok.com/@khaledsalahahmad' },
    { platform: 'linkedin' as SocialPlatform, label: 'LinkedIn', url: 'https://www.linkedin.com/in/dr-khaled-salah' },
    { platform: 'google' as SocialPlatform, label: 'Google', url: 'https://share.google/2dPxibzUqo9AB4F7u' },
  ],
}

/** FAQ categories, with the index of each seed general FAQ's category. */
export const faqCategorySeed = [
  { key: 'booking', name: { ar: 'الحجز والمواعيد', en: 'Booking & appointments' } as L },
  { key: 'cost', name: { ar: 'التكلفة', en: 'Costs' } as L },
  { key: 'visit', name: { ar: 'الفروع والزيارة', en: 'Branches & visits' } as L },
  { key: 'travel', name: { ar: 'من خارج القاهرة أو مصر', en: 'Travelling families' } as L },
  { key: 'doctor', name: { ar: 'عن الدكتور', en: 'About the doctor' } as L },
]
/** Category key for each entry of generalFaqs, in order. */
export const generalFaqCategory = ['booking', 'cost', 'visit', 'travel', 'doctor']

export const moreGeneralFaqs: { cat: string; q: L; a: L }[] = [
  { cat: 'booking', q: { ar: 'ممكن أغيّر أو ألغى الميعاد؟', en: 'Can I change or cancel my appointment?' }, a: { ar: 'أيوه، ابعتلنا على واتساب الفرع وهننقل الحجز ليوم تانى يناسب حضرتك.', en: 'Yes. Message the branch on WhatsApp and we will move your booking to another day that suits you.' } },
  { cat: 'booking', q: { ar: 'هل الكشف بميعاد محدد بالساعة؟', en: 'Is the consultation at a set time?' }, a: { ar: 'لأ. الحجز المسبق لازم عشان نأكد مكان حضرتك فى يوم العيادة، لكن الدخول للدكتور بيكون بأسبقية الحضور. كل ما توصل بدرى، دورك بيكون أقرب.', en: 'No. Booking ahead is required to secure your place on the clinic day, but patients are seen in order of arrival. The earlier you arrive, the sooner your turn.' } },
  { cat: 'booking', q: { ar: 'فيه كشف أونلاين؟', en: 'Is there an online consultation?' }, a: { ar: 'ممكن نبدأ باستشارة أونلاين لو حضرتك بعيد، وبعدها نرتّب الكشف فى العيادة لو محتاج.', en: 'We can start with an online consultation if you are far away, then arrange a clinic visit if needed.' } },
  { cat: 'visit', q: { ar: 'أجهّز إيه قبل الكشف؟', en: 'What should I bring to the consultation?' }, a: { ar: 'أى تحاليل أو أشعة أو تقارير قديمة، وأسئلتك مكتوبة لو حابب، عشان منسيبش حاجة.', en: 'Any previous tests, scans or reports, and your questions written down if you like, so nothing is missed.' } },
  { cat: 'doctor', q: { ar: 'الدكتور بيرد على الأسئلة بعد العملية؟', en: 'Does the doctor answer questions after surgery?' }, a: { ar: 'أيوه، فيه خط مفتوح بعد العملية لأى سؤال، ورسالة متابعة تانى يوم.', en: 'Yes. There is an open line after surgery for any question, and a follow-up message the next day.' } },
]
