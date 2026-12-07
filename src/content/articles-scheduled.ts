import type { L } from '../lib/i18n'

/**
 * Scheduled articles: two a month, 10 Dec 2026 to 25 Dec 2027. Each one appears on the
 * public site from its `date` (Cairo time) and is listed as "Scheduled" in the dashboard
 * until then. DRAFT medical wording: the doctor reviews every line before it goes live.
 * Rules: no promises of results, never assume the child's condition, no exclamation marks.
 */
export const scheduledArticles: { slug: string; procedure?: string; date: string; title: L; excerpt: L; body: L }[] = [
  {
    slug: 'cold-before-surgery',
    date: '2026-12-10',
    title: { ar: "طفلى عنده برد قبل العملية: نأجل ولا لأ؟", en: "My child has a cold before surgery: should we postpone?" },
    excerpt: { ar: "البرد فى الشتا منتشر جدًا. القرار بيعتمد على شدة الأعراض ونوع العملية.", en: "Winter colds are very common. The decision depends on how bad the symptoms are and the type of operation." },
    body: {
      ar: "## ليه البرد مهم قبل التخدير؟\nالبرد بيخلى مجرى الهوا أكثر حساسية، وده ممكن يزود الكحة أو ضيق النفس وقت التخدير وبعده.\n\n## غالبًا ممكن نكمل\nرشح خفيف من غير سخونية، والطفل نشيط وبياكل كويس.\n\n## غالبًا بنأجل\nسخونية، كحة بلغم، صفير فى الصدر، أو الطفل تعبان ومش بياكل. التأجيل غالبًا من أسبوعين لأربعة.\n\n## إيه المطلوب منك؟\nكلم العيادة قبل الميعاد بيوم أو اتنين لو الطفل تعب، ومتستناش لحد يوم العملية. فريق التخدير هو اللى بياخد القرار بعد ما يكشف على الطفل.\n\nالعمليات العاجلة زى الزايدة أو الفتق المحشور مبتتأجلش، والفريق بيتعامل معاها بالاحتياطات المناسبة.",
      en: "## Why does a cold matter before anesthesia?\nA cold makes the airway more sensitive, which can increase coughing or breathing difficulty during and after anesthesia.\n\n## Usually we can go ahead\nA mild runny nose without fever, and a child who is active and eating well.\n\n## Usually we postpone\nFever, a chesty cough, wheezing, or a child who is unwell and not eating. The delay is usually two to four weeks.\n\n## What we need from you\nCall the clinic a day or two before the date if your child gets ill; do not wait until the day of surgery. The anesthesia team makes the decision after examining the child.\n\nUrgent operations such as appendicitis or a stuck hernia are not postponed, and the team takes the right precautions.",
    },
  },
  {
    slug: 'swallowed-battery-magnet',
    date: '2026-12-25',
    title: { ar: "طفل بلع بطارية أو مغناطيس: طوارئ متستناش", en: "A child swallowed a button battery or magnet: an emergency not to wait on" },
    excerpt: { ar: "العملة غالبًا بتعدى، لكن البطارية الصغيرة والمغناطيس ممكن يعملوا ضرر خطير فى ساعات.", en: "A coin often passes, but button batteries and magnets can cause serious damage within hours." },
    body: {
      ar: "## ليه البطارية مختلفة؟\nبطارية الريموت أو الساعة الصغيرة لو وقفت فى المريء ممكن تعمل حرق فى ساعتين. وأحيانًا الطفل ميبانش عليه حاجة فى الأول.\n\n## والمغناطيس؟\nقطعتين مغناطيس أو أكتر ممكن يشدوا بعض من خلال جدار الأمعاء ويعملوا ثقب.\n\n## اعمل إيه؟\nروح الطوارئ فورًا لو شكيت إن الطفل بلع بطارية أو أكتر من مغناطيس، حتى لو كويس.\nمتحاولش ترجّعه.\nخد معاك نفس نوع البطارية لو موجود.\n\n## علامات تقلق\nكحة أو ريالة كتير، صعوبة بلع، ترجيع، وجع فى الصدر أو البطن، رفض الأكل.\n\n## الوقاية\nاقفل غطا البطاريات فى اللعب والريموت بمسمار، وشيل ألعاب المغناطيس الصغيرة بعيد عن الأطفال الصغيرين.",
      en: "## Why are batteries different?\nA small remote or watch battery stuck in the gullet can cause a burn within two hours. Sometimes the child seems fine at first.\n\n## And magnets?\nTwo or more magnets can attract each other through the bowel wall and cause a hole.\n\n## What to do\nGo to the emergency room at once if you suspect your child swallowed a battery or more than one magnet, even if they seem well.\nDo not try to make them vomit.\nTake the same type of battery with you if you have one.\n\n## Worrying signs\nCoughing or drooling, difficulty swallowing, vomiting, chest or tummy pain, refusing food.\n\n## Prevention\nScrew the battery covers on toys and remotes, and keep small magnetic toys away from young children.",
    },
  },
  {
    slug: 'hypospadias-parents-guide',
    procedure: 'hypospadias',
    date: '2027-01-10',
    title: { ar: "الإحليل التحتى: أسئلة الأهل الأولى", en: "Hypospadias: parents' first questions" },
    excerpt: { ar: "فتحة البول فى مكان مختلف عن الطبيعى. إيه معناها، وإمتى نقرر، وليه منعملش طهارة قبل الكشف.", en: "The urine opening is in a different place than usual. What it means, when to decide, and why not to circumcise before the check." },
    body: {
      ar: "## يعنى إيه إحليل تحتى؟\nفتحة مجرى البول بتكون على الجزء التحتانى من العضو بدل طرفه. وأحيانًا بيكون فيه انحناء أو جلدة غير مكتملة.\n\n## أهم نصيحة\nمتعملش طهارة قبل ما الطفل يتكشف عليه، لأن الجلدة دى ممكن نحتاجها فى التصليح.\n\n## إمتى القرار؟\nالكشف بيحدد مكان الفتحة ودرجة الانحناء. السن المناسب للتصليح بيتحدد فى الكشف حسب حالة الطفل ووزنه.\n\n## العملية\nبتتعمل تحت تخدير كلى، والدكتور بيشرحلك الخطوات ومدة القسطرة البولية بعدها والرعاية فى البيت.\n\n## المتابعة\nمهمة بعد العملية، عشان نطمن على مجرى البول والشكل مع نمو الطفل.\n\nكل حالة ليها تفاصيلها، والكلام ده عام. اسأل الدكتور عن حالة ابنك.",
      en: "## What is hypospadias?\nThe urine opening is on the underside of the penis instead of at the tip. Sometimes there is a bend or an incomplete foreskin.\n\n## The most important advice\nDo not circumcise before the child is examined, because the foreskin may be needed for the repair.\n\n## When to decide\nThe examination shows where the opening is and how much bend there is. The right age for repair is decided at the consultation, based on the child's condition and weight.\n\n## The operation\nIt is done under general anesthesia, and the doctor explains the steps, how long the urinary catheter stays afterwards and home care.\n\n## Follow-up\nIt matters after the operation, to check the urine stream and appearance as the child grows.\n\nEvery case has its own details, and this is general information. Ask the doctor about your son.",
    },
  },
  {
    slug: 'constipation-when-surgical',
    procedure: 'hirschsprung',
    date: '2027-01-25',
    title: { ar: "الإمساك عند الأطفال: إمتى يكون محتاج جراح؟", en: "Constipation in children: when does it need a surgeon?" },
    excerpt: { ar: "أغلب الإمساك بيتعالج بالأكل والعادات. لكن فيه علامات بتخلينا نفكر فى سبب خلقى.", en: "Most constipation improves with diet and habits. But some signs make us think of a congenital cause." },
    body: {
      ar: "## الإمساك العادى\nمنتشر جدًا، خصوصًا وقت الفطام أو دخول الحمام لوحده أو المدرسة. بيتحسن بالمية والخضار والفاكهة ومواعيد ثابتة للحمام.\n\n## علامات تخلينا نفحص أكتر\nالمولود منزلش البراز فى أول 48 ساعة من الولادة.\nبطن منفوخة جامد مع ترجيع.\nإمساك من أول أيام العمر ومش بيتحسن بالعلاج.\nضعف فى الوزن والنمو.\n\n## ليه؟\nالعلامات دى ممكن تكون بسبب مرض هيرشسبرونج، وهو غياب خلايا عصبية فى جزء من الأمعاء، أو مشاكل خلقية فى فتحة الشرج.\n\n## التشخيص\nكشف، أشعة بالصبغة، وأحيانًا عينة من الأمعاء.\n\nمتديش ملينات أو حقن شرجية كتير من غير استشارة. الكشف بدرى بيوفر على الطفل كتير.",
      en: "## Ordinary constipation\nVery common, especially during weaning, toilet training or starting school. It improves with water, vegetables, fruit and regular toilet times.\n\n## Signs that need more checks\nThe newborn did not pass stool in the first 48 hours after birth.\nA very swollen tummy with vomiting.\nConstipation from the first days of life that does not improve with treatment.\nPoor weight gain and growth.\n\n## Why?\nThese signs can come from Hirschsprung disease, where part of the bowel lacks nerve cells, or from congenital problems of the anus.\n\n## Diagnosis\nAn examination, a contrast X-ray, and sometimes a small bowel sample.\n\nDo not give laxatives or enemas often without advice. An early check spares the child a lot.",
    },
  },
  {
    slug: 'planning-surgery-around-ramadan',
    date: '2027-02-10',
    title: { ar: "عملية الطفل قبل رمضان ولا بعده؟ نخطط إزاى", en: "Before or after Ramadan? Planning your child's operation" },
    excerpt: { ar: "العمليات المخططة ممكن تتظبط على ظروف الأسرة فى رمضان والعيد، والعاجلة مبتستناش.", en: "Planned operations can fit the family's Ramadan and Eid plans; urgent ones cannot wait." },
    body: {
      ar: "## العمليات المخططة\nزى الطهارة، الفتق غير المحشور، الخصية المعلقة. كتير من الأسر بتحب تخلّصها قبل رمضان أو بعد العيد. ده ممكن غالبًا، والدكتور بيقولك هل التأجيل كام أسبوع مناسب لحالة الطفل.\n\n## العمليات اللى مبتستناش\nالفتق المحشور، الزايدة، الالتواء، أى وجع شديد أو ترجيع مستمر. دى طوارئ فى أى وقت.\n\n## لو العملية فى رمضان\nالطفل نفسه مش صايم، ومواعيد الصيام قبل التخدير بتتكتب بالظبط.\nحد من الأهل يكون فاضى يومين بعد العملية للمتابعة فى البيت.\nاسأل عن مواعيد العيادة المختلفة فى رمضان.\n\n## نصيحة\nاحجز الكشف بدرى عشان يبقى فيه وقت للتحاليل واختيار الميعاد المناسب.",
      en: "## Planned operations\nSuch as circumcision, a hernia that is not stuck, or an undescended testis. Many families like to finish before Ramadan or after Eid. This is often possible, and the doctor tells you whether a delay of a few weeks suits the child's condition.\n\n## Operations that cannot wait\nA stuck hernia, appendicitis, torsion, any severe pain or persistent vomiting. These are emergencies at any time.\n\n## If the operation falls in Ramadan\nThe child is not fasting, and the fasting times before anesthesia are written exactly.\nOne parent should be free for two days afterwards to look after the child at home.\nAsk about the clinic's Ramadan hours.\n\n## A tip\nBook the consultation early so there is time for tests and choosing a suitable date.",
    },
  },
  {
    slug: 'circumcision-before-booking',
    procedure: 'circumcision',
    date: '2027-02-25',
    title: { ar: "قبل ما تحجز طهارة: 5 أسئلة اسألها", en: "Before you book a circumcision: 5 questions to ask" },
    excerpt: { ar: "الطهارة عملية بسيطة لكن ليها أصول. أسئلة تطمنك وتساعدك تختار صح.", en: "Circumcision is a simple operation, but it has its rules. Questions that reassure you and help you choose well." },
    body: {
      ar: "## 1. هل ابنى محتاج كشف الأول؟\nأيوه. الكشف بيتأكد إن مفيش حاجة زى الإحليل التحتى أو فتق أو خصية معلقة تغير الخطة.\n\n## 2. إيه السن المناسب؟\nبيتحدد فى الكشف حسب وزن الطفل وصحته.\n\n## 3. نوع التخدير إيه؟\nبيختلف حسب السن والطريقة، وطبيب التخدير بيشرح ده.\n\n## 4. مين هيعملها وفين؟\nفى مكان مجهز وتحت إشراف جراح أطفال وطبيب تخدير.\n\n## 5. إيه الرعاية فى البيت؟\nهتاخد ورقة مكتوبة فيها الغيار والأدوية والعلامات اللى تكلمنا عندها، وميعاد المتابعة.\n\nموسم الأعياد بيبقى زحمة، فاحجز الكشف بدرى. ومتقبلش وعود بنتيجة مضمونة من أى حد، أى عملية ليها احتمالات والدكتور بيشرحها بصراحة.",
      en: "## 1. Does my son need an examination first?\nYes. It checks that nothing such as hypospadias, a hernia or an undescended testis changes the plan.\n\n## 2. What is the right age?\nIt is decided at the consultation based on the child's weight and health.\n\n## 3. What type of anesthesia?\nIt depends on the age and the method, and the anesthetist explains it.\n\n## 4. Who will do it, and where?\nIn an equipped setting, under a pediatric surgeon and an anesthetist.\n\n## 5. What is the home care?\nYou get a written sheet with dressing, medicines, the signs to call us about, and the follow-up date.\n\nThe holiday season is busy, so book the consultation early. Do not accept promises of guaranteed results from anyone; every operation has risks, and the doctor explains them honestly.",
    },
  },
  {
    slug: 'burns-first-aid-children',
    date: '2027-03-10',
    title: { ar: "حروق الأطفال فى البيت: إسعاف أولى صح", en: "Burns at home: the right first aid for children" },
    excerpt: { ar: "مية سخنة، شاى، فرن. الدقايق الأولى بتفرق، والوصفات البلدى ممكن تضر.", en: "Hot water, tea, the oven. The first minutes matter, and home remedies can do harm." },
    body: {
      ar: "## أول حاجة\nبرّد الحرق بمية جارية عادية (مش تلج) لمدة 20 دقيقة.\nشيل الهدوم والحاجات الضيقة حوالين الحرق لو مش لازقة فى الجلد.\nغطى الحرق بقماشة نضيفة أو بلاستيك الطعام.\n\n## متعملش\nمتحطش معجون أسنان، زبدة، بن، أو تلج.\nمتفقعش الفقاقيع.\n\n## روح الطوارئ لو\nالحرق أكبر من كف إيد الطفل.\nفى الوش، الإيدين، الرجلين، أو المنطقة الحساسة.\nالجلد أبيض أو غامق أو مش بيحس.\nحرق كهربا أو كيماويات.\nالطفل صغير جدًا أو تعبان.\n\n## الوقاية\nخلى أيادى الحلل لجوه، والشاى والقهوة بعيد عن حافة الترابيزة، وجرب مية البانيو قبل الطفل. المطبخ فى مواسم العزومات بيبقى أخطر مكان.",
      en: "## First\nCool the burn under ordinary running water (not ice) for 20 minutes.\nRemove clothing and anything tight around the burn unless it is stuck to the skin.\nCover the burn with a clean cloth or cling film.\n\n## Do not\nDo not apply toothpaste, butter, coffee grounds or ice.\nDo not pop blisters.\n\n## Go to the emergency room if\nThe burn is bigger than the child's palm.\nIt is on the face, hands, feet or genitals.\nThe skin is white, dark or numb.\nIt is an electrical or chemical burn.\nThe child is very young or unwell.\n\n## Prevention\nTurn pan handles inwards, keep tea and coffee away from table edges, and test bath water before the child gets in. The kitchen is the most dangerous place during family gatherings.",
    },
  },
  {
    slug: 'neck-lump-child',
    procedure: 'neck-swellings',
    date: '2027-03-25',
    title: { ar: "ورم أو كلكيعة فى رقبة الطفل: إمتى نقلق؟", en: "A lump in a child's neck: when to worry" },
    excerpt: { ar: "أغلب كلاكيع الرقبة غدد ليمفاوية بتكبر مع البرد. لكن فيه أنواع خلقية محتاجة جراح.", en: "Most neck lumps are lymph nodes that swell with colds. But some congenital types need a surgeon." },
    body: {
      ar: "## الأكتر انتشارًا\nالغدد الليمفاوية بتكبر مع البرد والتهاب الزور والأسنان، وبتصغر فى أسابيع.\n\n## أنواع خلقية\nكيس فى نص الرقبة بيتحرك مع البلع أو إخراج اللسان.\nفتحة صغيرة أو كيس على جنب الرقبة بيطلع منها إفرازات.\nهذه محتاجة تقييم جراح أطفال، وغالبًا علاجها جراحى عشان متلتهبش.\n\n## علامات محتاجة كشف قريب\nكلكيعة بتكبر بسرعة أو أكبر من 2 سم وبتفضل أكتر من 4 إلى 6 أسابيع.\nصلبة ومش بتتحرك.\nمعاها سخونية مستمرة، عرق بالليل، أو نقص وزن.\n\n## الكشف\nكشف وأشعة تلفزيونية غالبًا، وأحيانًا تحاليل.\n\nأغلب الحالات بسيطة، لكن الكشف بيطمنك ويحدد الخطوة الصح.",
      en: "## The most common\nLymph nodes swell with colds, sore throats and teeth, and shrink over weeks.\n\n## Congenital types\nA cyst in the middle of the neck that moves when swallowing or sticking out the tongue.\nA small opening or cyst on the side of the neck that leaks fluid.\nThese need a pediatric surgeon's assessment, and are usually treated surgically so they do not get infected.\n\n## Signs that need a prompt check\nA lump growing fast, or larger than 2 cm and lasting more than 4 to 6 weeks.\nHard and fixed.\nWith persistent fever, night sweats or weight loss.\n\n## The check\nAn examination and usually an ultrasound, sometimes blood tests.\n\nMost cases are simple, but the check reassures you and decides the right next step.",
    },
  },
  {
    slug: 'intussusception-signs',
    procedure: 'intussusception',
    date: '2027-04-10',
    title: { ar: "الانغلاف المعوى: نوبات صريخ ووجع بطن عند الرضيع", en: "Intussusception: bouts of screaming and tummy pain in babies" },
    excerpt: { ar: "طفل بيصرخ ويشد رجليه ويهدى، وبعدين يرجع يصرخ؟ ده ممكن يكون طوارئ.", en: "A baby who screams, pulls up the legs, settles, then screams again? This can be an emergency." },
    body: {
      ar: "## إيه هو؟\nجزء من الأمعاء بيدخل جوه الجزء اللى بعده زى التلسكوب، فبيقفل الأمعاء. أكتر سن من 6 شهور لـ 3 سنين.\n\n## العلامات\nنوبات صريخ ووجع كل 15 لـ 20 دقيقة، الطفل بيشد رجليه على بطنه، وبين النوبات بيبقى عادى أو نعسان.\nترجيع، وممكن يبقى أخضر.\nبراز فيه دم ومخاط زى الجيلى، وده علامة متأخرة.\n\n## اعمل إيه؟\nروح الطوارئ فورًا. التشخيص بالأشعة التلفزيونية.\n\n## العلاج\nكتير من الحالات بتتفك بحقنة شرجية بالهوا أو المية تحت الأشعة. لو مفكتش أو الطفل تعبان، بتحتاج جراحة.\n\nكل ما التشخيص يبقى بدرى، العلاج بيبقى أبسط.",
      en: "## What is it?\nPart of the bowel slides into the next part like a telescope and blocks it. It is most common between 6 months and 3 years.\n\n## Signs\nBouts of screaming and pain every 15 to 20 minutes, with the legs drawn up, and the child quiet or sleepy in between.\nVomiting, which may be green.\nStool with blood and mucus like jelly, which is a late sign.\n\n## What to do\nGo to the emergency room at once. It is diagnosed by ultrasound.\n\n## Treatment\nMany cases are undone with an air or fluid enema under imaging. If not, or if the child is unwell, surgery is needed.\n\nThe earlier the diagnosis, the simpler the treatment.",
    },
  },
  {
    slug: 'testicular-torsion-emergency',
    date: '2027-04-25',
    title: { ar: "وجع مفاجئ فى الخصية: 6 ساعات بتفرق", en: "Sudden pain in the testicle: six hours that matter" },
    excerpt: { ar: "التواء الخصية طوارئ جراحية. الإحراج ممكن يخلى الولد يسكت، فاتكلم معاه.", en: "Testicular torsion is a surgical emergency. Embarrassment can keep a boy quiet, so talk to him." },
    body: {
      ar: "## إيه هو؟\nالخصية بتلف حوالين الحبل اللى بيغذيها فالدم بيقف. أكتر سن عند المراهقين، لكن ممكن يحصل فى أى سن حتى المولود.\n\n## العلامات\nوجع شديد ومفاجئ فى الخصية أو أسفل البطن.\nتورم واحمرار.\nترجيع أحيانًا.\nالخصية أعلى من مكانها.\n\n## ليه السرعة؟\nكل ما الجراحة تبقى أسرع، فرصة إنقاذ الخصية أعلى، وأحسن فرصة فى أول 6 ساعات.\n\n## اعمل إيه؟\nروح الطوارئ فورًا، ومتستناش الصبح ولا تدى مسكن وتستنى.\n\n## كلم ابنك\nالولاد الكبار ممكن يتكسفوا يقولوا. قوله إن أى وجع هناك لازم يقوله على طول، وده مش حاجة تكسف.",
      en: "## What is it?\nThe testicle twists around the cord that supplies it, so the blood flow stops. It is most common in teenagers but can happen at any age, even in newborns.\n\n## Signs\nSudden severe pain in the testicle or lower tummy.\nSwelling and redness.\nSometimes vomiting.\nThe testicle sits higher than usual.\n\n## Why the rush?\nThe sooner the operation, the better the chance of saving the testicle, with the best chance in the first 6 hours.\n\n## What to do\nGo to the emergency room straight away. Do not wait until morning or give a painkiller and wait.\n\n## Talk to your son\nOlder boys may be too embarrassed to say. Tell him that any pain there must be reported at once, and that it is nothing to be embarrassed about.",
    },
  },
  {
    slug: 'phimosis-not-always-surgery',
    procedure: 'circumcision',
    date: '2027-05-10',
    title: { ar: "ضيق الجلدة عند الأطفال: مش كل حالة محتاجة عملية", en: "A tight foreskin in boys: not every case needs surgery" },
    excerpt: { ar: "الجلدة الضيقة طبيعية فى السنين الأولى. إمتى تبقى مشكلة، وإزاى نتعامل معاها.", en: "A tight foreskin is normal in the early years. When it becomes a problem and how it is handled." },
    body: {
      ar: "## طبيعى فى الأول\nعند أغلب الولاد الصغيرين الجلدة مش بترجع لورا بالكامل، وده طبيعى وبيتحسن مع الوقت.\n\n## متعملش\nمتحاولش ترجّع الجلدة بالعافية، ده ممكن يعمل جروح وتليف.\n\n## إمتى نكشف؟\nالتهابات متكررة واحمرار وصديد.\nانتفاخ الجلدة وقت التبول أو صعوبة فى التبول.\nالجلدة رجعت لورا واتحشرت ومش راجعة، ودى طوارئ.\nضيق بعد سن المدرسة مع أعراض.\n\n## العلاج\nأحيانًا كريم بيتحط لفترة بيحل المشكلة. وفى حالات معينة الطهارة أو عملية توسيع بتبقى الحل. القرار بعد الكشف.\n\n## النظافة\nمية فاترة وقت الحمام كفاية، ومن غير صابون قوى.",
      en: "## Normal at first\nIn most young boys the foreskin does not pull back fully, which is normal and improves with time.\n\n## Do not\nDo not force the foreskin back; this can cause tears and scarring.\n\n## When to get it checked\nRepeated infections, redness and pus.\nBallooning of the foreskin when passing urine, or difficulty passing urine.\nThe foreskin pulled back and stuck, which is an emergency.\nTightness with symptoms after school age.\n\n## Treatment\nSometimes a cream used for a period solves it. In some cases circumcision or a widening procedure is the answer. The decision follows the examination.\n\n## Hygiene\nLukewarm water at bath time is enough, without harsh soap.",
    },
  },
  {
    slug: 'summer-travel-after-surgery',
    date: '2027-05-25',
    title: { ar: "المصيف بعد العملية: إمتى الطفل ينزل البحر ويسافر؟", en: "Summer holidays after surgery: when can the child swim and travel?" },
    excerpt: { ar: "الجرح محتاج وقت يقفل قبل البحر والبيسين. خطط الإجازة مع ميعاد العملية.", en: "A wound needs time to close before the sea or pool. Plan the holiday around the operation date." },
    body: {
      ar: "## السفر\nأغلب الأطفال يقدروا يسافروا بالعربية بعد أيام من العمليات البسيطة، لكن اسأل الدكتور حسب العملية والمسافة، وخلى رقم العيادة معاك.\n\n## البحر والبيسين\nغالبًا بعد ما الجرح يقفل تمامًا والغرز تختفى، وده بيكون من أسبوعين لـ 3 أسابيع فى أغلب العمليات البسيطة. الدكتور بيحدد الميعاد فى المتابعة.\n\n## الرمل والشمس\nالرمل بيلوث الجرح، فاحميه. والندبة الجديدة بتغمق مع الشمس، فغطيها أو حط واقى شمس بعد ما تقفل.\n\n## نصيحة\nلو العملية مخططة، اعملها بدرى فى الإجازة مش قبل السفر بيومين، عشان يبقى فيه وقت للمتابعة.",
      en: "## Travel\nMost children can travel by car a few days after simple operations, but ask the doctor based on the operation and the distance, and keep the clinic's number with you.\n\n## Sea and pool\nUsually once the wound has fully closed and the stitches are gone, which is two to three weeks after most simple operations. The doctor sets the date at follow-up.\n\n## Sand and sun\nSand can contaminate the wound, so protect it. A new scar darkens in the sun, so cover it or use sunscreen once it has closed.\n\n## A tip\nIf the operation is planned, do it early in the holiday, not two days before you travel, so there is time for follow-up.",
    },
  },
  {
    slug: 'uti-and-reflux-children',
    date: '2027-06-10',
    title: { ar: "التهابات البول المتكررة عند الأطفال: إمتى نفكر فى الارتجاع؟", en: "Repeated urine infections in children: when to think of reflux" },
    excerpt: { ar: "التهاب بول مع سخونية عند طفل صغير محتاج متابعة، وأحيانًا السبب ارتجاع للكلى.", en: "A urine infection with fever in a young child needs follow-up, and sometimes the cause is reflux to the kidneys." },
    body: {
      ar: "## ليه مهم؟\nالتهاب البول مع سخونية عند الأطفال الصغيرين ممكن يوصل للكلى. ولو اتكرر، ممكن يأثر عليها.\n\n## الارتجاع البولى\nالبول بيرجع من المثانة للحالب والكلى بدل ما ينزل. ساعات بيكون خلقى وبيتحسن مع السن.\n\n## إمتى نفحص؟\nأول التهاب بول بسخونية عند طفل صغير.\nالتهابات متكررة.\nأشعة الحمل كانت بتقول إن فيه تضخم فى الكلى.\n\n## الفحوصات\nأشعة تلفزيونية على الكلى والمثانة، وأحيانًا أشعة بالصبغة على المثانة.\n\n## العلاج\nكتير من الحالات بتتابع بالمضاد الحيوى الوقائى. وفى حالات معينة بنحتاج تدخل بالمنظار أو جراحة.\n\n## فى البيت\nمية كفاية، علاج الإمساك، ومتأخرش دخول الحمام.",
      en: "## Why does it matter?\nA urine infection with fever in young children can reach the kidneys, and if it repeats it can affect them.\n\n## Vesicoureteral reflux\nUrine flows back from the bladder up towards the kidneys. It is sometimes congenital and often improves with age.\n\n## When to investigate\nThe first urine infection with fever in a young child.\nRepeated infections.\nPregnancy scans showed a swollen kidney.\n\n## Tests\nAn ultrasound of the kidneys and bladder, and sometimes a contrast study of the bladder.\n\n## Treatment\nMany cases are followed with a preventive antibiotic. Some need an endoscopic procedure or surgery.\n\n## At home\nEnough water, treating constipation, and not holding urine for long.",
    },
  },
  {
    slug: 'antenatal-hydronephrosis',
    procedure: 'neonatal-surgery',
    date: '2027-06-25',
    title: { ar: "أشعة الحمل قالت إن كلية الجنين متضخمة: نعمل إيه بعد الولادة؟", en: "The pregnancy scan showed a swollen baby kidney: what happens after birth?" },
    excerpt: { ar: "تضخم الكلى فى أشعة الحمل منتشر، وأغلبه بيتحسن لوحده. المهم خطة متابعة واضحة.", en: "A swollen kidney on a pregnancy scan is common, and most improve on their own. What matters is a clear follow-up plan." },
    body: {
      ar: "## يعنى إيه؟\nحوض الكلية فى الجنين واسع شوية، والبول متجمع فيه أكتر من العادى.\n\n## أغلب الحالات بسيطة\nكتير منها بيتحسن فى الشهور الأولى من غير أى تدخل.\n\n## بعد الولادة\nأشعة تلفزيونية على الكلى بعد أول أسبوع من الولادة عادة، مش فى أول يوم.\nحسب النتيجة، أحيانًا نحتاج أشعة تانية أو مسح ذرى على الكلى.\nأحيانًا مضاد حيوى وقائى.\n\n## إمتى بنحتاج جراحة؟\nلو فيه ضيق واضح بيأثر على وظيفة الكلية أو بيزيد مع الوقت، أو التهابات متكررة.\n\n## هاتى معاكى\nكل أشعة الحمل وتقاريرها، دى بتساعد جدًا فى المقارنة.",
      en: "## What does it mean?\nThe baby's kidney pelvis is a little wide, with more urine collecting than usual.\n\n## Most cases are mild\nMany improve in the first months without any intervention.\n\n## After birth\nA kidney ultrasound, usually after the first week rather than on day one.\nDepending on the result, sometimes a further scan or a kidney function scan.\nSometimes a preventive antibiotic.\n\n## When is surgery needed?\nIf there is a clear narrowing affecting kidney function or getting worse, or repeated infections.\n\n## Bring with you\nAll pregnancy scans and reports; they help a great deal with comparison.",
    },
  },
  {
    slug: 'infant-reflux-normal-or-not',
    procedure: 'pyloric-stenosis',
    date: '2027-07-10',
    title: { ar: "ترجيع الرضيع: طبيعى ولا محتاج كشف؟", en: "Baby spitting up: normal or does it need a check?" },
    excerpt: { ar: "أغلب الرضع بيرجّعوا شوية بعد الرضعة. لكن فيه أنواع ترجيع محتاجة كشف سريع.", en: "Most babies spit up a little after feeds. But some kinds of vomiting need a prompt check." },
    body: {
      ar: "## الطبيعى\nترجيع كميات صغيرة بعد الرضعة، والطفل مبسوط وبيزيد فى الوزن. ده بيتحسن غالبًا قبل سنة.\n\n## نصايح\nتكريع الطفل فى نص الرضعة وآخرها.\nخليه قاعد شوية بعد الرضعة.\nمتزوديش كمية الرضعة.\n\n## محتاج كشف سريع\nترجيع جامد بيطلع لبعيد بعد كل رضعة، خصوصًا من أسبوعين لشهرين، والطفل جعان على طول. ده ممكن يكون ضيق فى فتحة المعدة.\nترجيع أخضر: طوارئ فورًا.\nترجيع مع دم.\nقلة البول، أو نقص الوزن، أو خمول.\n\n## التشخيص\nكشف وأشعة تلفزيونية، وبتحدد إذا كان فيه سبب جراحى.",
      en: "## What is normal\nSmall amounts after feeds in a happy baby who is gaining weight. It usually settles before one year.\n\n## Tips\nWind the baby halfway through and at the end of the feed.\nKeep them upright for a while after feeding.\nDo not increase the feed volume.\n\n## Needs a prompt check\nForceful vomiting that shoots out after every feed, especially from two weeks to two months, in a baby who is always hungry. This can be a narrowed stomach outlet.\nGreen vomit: an emergency, go at once.\nVomit with blood.\nFewer wet nappies, weight loss or listlessness.\n\n## Diagnosis\nAn examination and an ultrasound show whether there is a surgical cause.",
    },
  },
  {
    slug: 'day-case-surgery-children',
    date: '2027-07-25',
    title: { ar: "عملية اليوم الواحد: الطفل بيروّح فى نفس اليوم", en: "Day-case surgery: the child goes home the same day" },
    excerpt: { ar: "كتير من عمليات الأطفال بتتعمل ويرجعوا البيت فى نفس اليوم. إيه اللى يحصل وإيه المطلوب.", en: "Many children's operations are done with the child home the same day. What happens and what is needed." },
    body: {
      ar: "## أمثلة\nالفتق الإربى والسرى، الطهارة، الخصية المعلقة فى حالات كتير، والقيلة المائية.\n\n## اليوم بيمشى إزاى؟\nالوصول قبل الميعاد بنص ساعة.\nكشف التخدير والتأكد من الصيام.\nالعملية.\nفترة إفاقة وملاحظة لحد ما الطفل يفوق ويشرب ويبقى مستقر.\nالخروج بورقة الرعاية والأدوية.\n\n## شروط الخروج\nالطفل فايق، شرب من غير ترجيع، الوجع متحكم فيه، والأهل فاهمين التعليمات.\n\n## فى البيت\nراحة يومين تلاتة، ومسكن فى مواعيده. ابعت على واتساب الفرع لو عندك أى سؤال.\n\n## إمتى يفضل فى المستشفى؟\nالرضع الصغيرين جدًا أو المبتسرين، أو لو فيه سبب صحى تانى، الدكتور بيقرر ده قبلها.",
      en: "## Examples\nInguinal and umbilical hernia, circumcision, many undescended testis operations, and hydrocele.\n\n## How the day goes\nArrive half an hour early.\nThe anesthesia check and confirming fasting.\nThe operation.\nRecovery and observation until the child is awake, drinking and stable.\nGoing home with the care sheet and medicines.\n\n## Before going home\nThe child is awake, has drunk without vomiting, pain is controlled, and the parents understand the instructions.\n\n## At home\nTwo or three days of rest, and painkillers on time. Message the branch on WhatsApp with any question.\n\n## When does the child stay in?\nVery young or premature babies, or another health reason; the doctor decides this beforehand.",
    },
  },
  {
    slug: 'hernia-in-girls',
    procedure: 'inguinal-hernia',
    date: '2027-08-10',
    title: { ar: "الفتق الإربى عند البنات: ليه ميتأجلش؟", en: "Inguinal hernia in girls: why it should not wait" },
    excerpt: { ar: "الفتق أقل عند البنات لكنه موجود، وساعات المبيض بيكون جوه الفتق.", en: "Hernias are less common in girls but they happen, and sometimes the ovary is inside the hernia." },
    body: {
      ar: "## إزاى بيبان؟\nانتفاخ فى منطقة أعلى الفخذ أو الشفرة، بيظهر مع العياط أو الكحة ويختفى وقت الراحة.\n\n## ليه مهم؟\nعند البنات أحيانًا المبيض بيكون جوه الفتق، ولو اتحشر ممكن يتأثر الدم الواصل له.\n\n## علامات طوارئ\nالانتفاخ بقى صلب ومش بيرجع.\nوجع أو عياط مستمر.\nترجيع.\nاحمرار.\n\n## العلاج\nعملية بسيطة غالبًا فى نفس اليوم، بفتحة صغيرة أو بالمنظار حسب الحالة.\n\nلو لاحظتى انتفاخ، صوّريه وهو ظاهر وتعالى بالصورة، لأنه ممكن يختفى وقت الكشف.",
      en: "## How does it show?\nA swelling at the top of the thigh or the labia that appears with crying or coughing and goes at rest.\n\n## Why does it matter?\nIn girls the ovary is sometimes inside the hernia, and if it gets stuck its blood supply can be affected.\n\n## Emergency signs\nThe swelling is hard and does not go back.\nConstant pain or crying.\nVomiting.\nRedness.\n\n## Treatment\nA simple operation, usually a day case, through a small cut or by laparoscopy depending on the case.\n\nIf you see a swelling, photograph it while it shows and bring the photo, because it may disappear during the examination.",
    },
  },
  {
    slug: 'blood-tests-before-surgery',
    date: '2027-08-25',
    title: { ar: "التحاليل قبل عملية الطفل: إيه اللى محتاجينه وليه", en: "Blood tests before a child's operation: what is needed and why" },
    excerpt: { ar: "مش كل عملية محتاجة تحاليل كتير. الدكتور بيطلب اللى يخص حالة طفلك بس.", en: "Not every operation needs many tests. The doctor asks only for what fits your child." },
    body: {
      ar: "## العمليات البسيطة\nالطفل السليم فى عملية بسيطة كتير مش بيحتاج غير تحاليل قليلة أو مفيش خالص، حسب تقييم الدكتور والتخدير.\n\n## تحاليل ممكن تتطلب\nصورة دم: للأنيميا.\nسيولة الدم: لو فيه تاريخ نزيف فى العيلة أو عملية معينة.\nوظايف كلى أو أملاح: فى بعض الحالات.\n\n## مهم تقول للدكتور\nلو حد فى العيلة عنده سيولة أو نزيف كتير بعد خلع سنة أو عمليات.\nأى مشاكل مع البنج قبل كده عند الطفل أو العيلة.\nأى أمراض مزمنة أو أدوية.\n\n## نصيحة\nهات التحاليل القديمة معاك، وممكن تغنى عن تكرارها. ولو الطفل خايف من السن، قوله الحقيقة ببساطة وطمنه.",
      en: "## Simple operations\nA healthy child having a simple operation often needs few or no tests, depending on the doctor's and anesthetist's assessment.\n\n## Tests that may be requested\nBlood count: for anaemia.\nClotting: if there is a family history of bleeding or for certain operations.\nKidney function or salts: in some cases.\n\n## Important to tell the doctor\nIf anyone in the family bleeds easily or a lot after tooth extraction or surgery.\nAny previous problems with anesthesia in the child or family.\nAny chronic illness or medicines.\n\n## A tip\nBring previous results with you; they may make repeating tests unnecessary. If your child fears the needle, tell them the truth simply and reassure them.",
    },
  },
  {
    slug: 'skin-lumps-dermoid-cysts',
    date: '2027-09-10',
    title: { ar: "كلكيعات الجلد عند الأطفال: الكيس الجلدانى وغيره", en: "Skin lumps in children: dermoid cysts and others" },
    excerpt: { ar: "كلكيعة صغيرة جنب الحاجب أو فى الراس؟ أغلبها حميد، لكن بعضها محتاج إزالة.", en: "A small lump by the eyebrow or on the head? Most are harmless, but some need removing." },
    body: {
      ar: "## الكيس الجلدانى\nكلكيعة صغيرة ناعمة غالبًا جنب طرف الحاجب أو على الراس، موجودة من الولادة أو بتظهر بدرى. بتكبر ببطء.\n\n## ليه بنشيله؟\nممكن يكبر أو يلتهب أو يفتح. وإزالته وهو صغير أسهل.\n\n## أنواع تانية\nالغدد الليمفاوية.\nالأكياس الدهنية.\nالأوعية الدموية الحميدة (الوحمات الحمرا)، وأغلبها بيصغر لوحده.\n\n## محتاج كشف\nأى كلكيعة فى نص الوش أو على العمود الفقرى أو فوق الأنف، لأنها أحيانًا بتكون متوصلة بحاجة جوه وتحتاج أشعة قبل أى تدخل.\nكلكيعة بتكبر بسرعة أو صلبة.\n\nالكشف غالبًا بالعين وأشعة تلفزيونية بسيطة.",
      en: "## Dermoid cyst\nA small, smooth lump, often at the outer end of the eyebrow or on the scalp, present from birth or appearing early. It grows slowly.\n\n## Why remove it?\nIt can grow, get infected or open. Removing it while small is easier.\n\n## Other types\nLymph nodes.\nSebaceous cysts.\nBenign blood-vessel marks (strawberry marks), most of which shrink on their own.\n\n## Needs a check\nAny lump in the midline of the face, on the spine or over the nose, because these sometimes connect to something deeper and need imaging before any procedure.\nA lump that grows fast or is hard.\n\nThe check is usually a look and a simple ultrasound.",
    },
  },
  {
    slug: 'premature-babies-hernia',
    procedure: 'neonatal-surgery',
    date: '2027-09-25',
    title: { ar: "المبتسرين والفتق: ليه أكتر وإمتى العملية؟", en: "Premature babies and hernias: why more often, and when to operate" },
    excerpt: { ar: "الأطفال المبتسرين أكثر عرضة للفتق الإربى، والتوقيت بيتحدد مع فريق الحضانات.", en: "Premature babies are more prone to inguinal hernia, and the timing is set with the neonatal team." },
    body: {
      ar: "## ليه أكتر؟\nالقناة اللى بتنزل منها الخصية أو اللى بتقفل قبل الولادة بتكون لسه مفتوحة عند المولود قبل ميعاده.\n\n## الخطر\nالأمعاء ممكن تتحشر فى الفتق، والخطر ده أعلى عند الرضع الصغيرين.\n\n## التوقيت\nكتير من الحالات بتتعمل قبل الخروج من الحضانة أو بعده بفترة قصيرة، حسب وزن الطفل وتنفسه. القرار مع طبيب الحضانة والتخدير.\n\n## بعد العملية\nالمبتسرين أحيانًا بيحتاجوا ملاحظة ليلة لمتابعة التنفس بعد التخدير.\n\n## اعرفى العلامات\nانتفاخ صلب مش بيرجع، عياط مستمر، ترجيع، أو رفض الرضاعة: طوارئ.",
      en: "## Why more often?\nThe channel the testicle descends through, which normally closes before birth, is often still open in a baby born early.\n\n## The risk\nBowel can get stuck in the hernia, and this risk is higher in young babies.\n\n## Timing\nMany are repaired before leaving the neonatal unit or soon after, depending on weight and breathing. The decision is made with the neonatologist and anesthetist.\n\n## After the operation\nPremature babies sometimes need an overnight stay to watch their breathing after anesthesia.\n\n## Know the signs\nA hard swelling that does not go back, constant crying, vomiting or refusing feeds: an emergency.",
    },
  },
  {
    slug: 'anal-fissure-toddlers',
    date: '2027-10-10',
    title: { ar: "دم مع البراز عند الطفل الصغير: غالبًا شرخ", en: "Blood with stool in a toddler: usually a fissure" },
    excerpt: { ar: "خط دم صغير على البراز مع وجع وقت الحمام غالبًا شرخ من الإمساك، وبيتعالج بسهولة.", en: "A small streak of blood on the stool with pain on the toilet is usually a fissure from constipation, and it is easy to treat." },
    body: {
      ar: "## إيه هو الشرخ؟\nجرح صغير فى فتحة الشرج بسبب براز ناشف وكبير.\n\n## العلامات\nخط دم أحمر فاتح على البراز أو المناديل.\nوجع وعياط وقت الحمام.\nالطفل بيمسك نفسه عشان خايف، فالإمساك بيزيد.\n\n## العلاج\nعلاج الإمساك أهم حاجة: مية وخضار وفاكهة، وملين يصفه الدكتور.\nقعدة فى مية دافية.\nكريم موضعى أحيانًا.\nأغلب الحالات بتتحسن فى أسابيع.\n\n## محتاج كشف سريع\nدم كتير أو غامق، أو دم مع مخاط وسخونية.\nدم من غير إمساك.\nدم مع ألم بطن شديد أو ترجيع.\nالرضيع الصغير جدًا.",
      en: "## What is a fissure?\nA small tear at the anus caused by a large, hard stool.\n\n## Signs\nA bright red streak on the stool or tissue.\nPain and crying on the toilet.\nThe child holds back out of fear, so constipation gets worse.\n\n## Treatment\nTreating constipation is the key: water, vegetables, fruit, and a laxative prescribed by the doctor.\nWarm water baths.\nSometimes a cream.\nMost cases improve within weeks.\n\n## Needs a prompt check\nA lot of blood, or dark blood, or blood with mucus and fever.\nBlood without constipation.\nBlood with severe tummy pain or vomiting.\nA very young baby.",
    },
  },
  {
    slug: 'newborn-surgical-checks',
    procedure: 'neonatal-surgery',
    date: '2027-10-25',
    title: { ar: "كشف المولود: الحاجات اللى جراح الأطفال بيبص عليها", en: "The newborn check: what a pediatric surgeon looks for" },
    excerpt: { ar: "بعض الحاجات الخلقية البسيطة لو اتكشفت بدرى علاجها أسهل.", en: "Some simple congenital conditions are easier to treat when found early." },
    body: {
      ar: "## الخصيتين\nهل الخصيتين فى مكانهم؟ الخصية المعلقة محتاجة متابعة، ولو منزلتش بتتعالج قبل سنة ونص غالبًا.\n\n## فتحة البول\nمكانها طبيعى؟ ولو فيه إحليل تحتى متعملش طهارة قبل الكشف.\n\n## فتحة الشرج\nمكانها وحجمها طبيعى؟ والمولود نزل براز فى أول 48 ساعة؟\n\n## الفتق\nانتفاخ فى السرة أو أعلى الفخذ.\n\n## اللسان\nلجام اللسان لو بيأثر على الرضاعة.\n\n## العمود الفقرى\nأى كلكيعة أو نُقرة أو شعر فى أسفل الضهر.\n\nلو حد من الأطباء لاحظ حاجة من دول، احجز كشف جراحة أطفال من غير قلق. أغلبها بسيط والمهم التوقيت الصح.",
      en: "## The testicles\nAre both in place? An undescended testis needs follow-up, and if it does not come down it is usually treated before 18 months.\n\n## The urine opening\nIs it in the normal place? If there is hypospadias, do not circumcise before the check.\n\n## The anus\nIs it in the normal place and of normal size? Did the baby pass stool in the first 48 hours?\n\n## Hernias\nA swelling at the belly button or the top of the thigh.\n\n## The tongue\nA tongue-tie if it affects feeding.\n\n## The spine\nAny lump, dimple or tuft of hair low on the back.\n\nIf a doctor notices any of these, book a pediatric surgery consultation calmly. Most are simple, and what matters is the right timing.",
    },
  },
  {
    slug: 'choking-first-aid-parents',
    date: '2027-11-10',
    title: { ar: "الشردقة والاختناق: إسعاف أولى لازم كل أب وأم يعرفوه", en: "Choking: first aid every parent should know" },
    excerpt: { ar: "الطفل بيكح؟ سيبه يكح. مش قادر يكح ولا يتكلم؟ اتحرك فورًا.", en: "Is the child coughing? Let them cough. Cannot cough or speak? Act at once." },
    body: {
      ar: "## لو بيكح بقوة\nسيبه يكح ومتدخلش صباعك فى بقه.\n\n## لو مش قادر يكح ولا يعيط ولا يتنفس\nاطلب الإسعاف، وابدأ فورًا:\n\n## الرضيع (أقل من سنة)\n5 خبطات بين لوحى الكتف ووشه لتحت على دراعك.\nبعدها 5 ضغطات على الصدر بصباعين فى نص الصدر.\nكرر لحد ما الجسم يطلع أو الإسعاف يوصل.\n\n## الطفل الأكبر\n5 خبطات على الضهر.\nبعدها 5 ضغطات على البطن من ورا (مناورة هيمليك).\n\n## الوقاية\nالفول السودانى والمكسرات والعنب الكامل والفشار خطر تحت 4 سنين.\nقطّع الأكل صغير، والطفل ياكل وهو قاعد.\nبعّد اللعب الصغيرة.\n\nلو فضل يكح أو صوته اتغير بعد الشردقة، اعمل كشف حتى لو بقى كويس.",
      en: "## If coughing hard\nLet them cough, and do not put your finger in their mouth.\n\n## If unable to cough, cry or breathe\nCall an ambulance and start at once:\n\n## Babies (under one)\n5 back blows between the shoulder blades, face down along your arm.\nThen 5 chest thrusts with two fingers in the centre of the chest.\nRepeat until the object comes out or help arrives.\n\n## Older children\n5 back blows.\nThen 5 abdominal thrusts from behind (the Heimlich manoeuvre).\n\n## Prevention\nPeanuts, nuts, whole grapes and popcorn are dangerous under 4.\nCut food small, and let children eat sitting down.\nKeep small toys away.\n\nIf coughing continues or the voice changes after choking, get a check even if they seem fine.",
    },
  },
  {
    slug: 'labial-adhesions-girls',
    date: '2027-11-25',
    title: { ar: "التصاق الشفرتين عند البنات الصغيرين: بسيط ومنتشر", en: "Labial adhesions in young girls: simple and common" },
    excerpt: { ar: "منظر بيقلق الأم، لكنه غالبًا بسيط وأحيانًا بيتفك لوحده.", en: "It worries mothers, but it is usually simple and sometimes resolves on its own." },
    body: {
      ar: "## إيه هو؟\nالشفرتين الصغيرتين بيلزقوا فى بعض بغشاء رقيق، غالبًا بين 3 شهور و6 سنين، بسبب قلة الهرمونات فى السن ده.\n\n## هل خطير؟\nغالبًا لأ، ومبيأثرش على المستقبل.\n\n## إمتى يحتاج علاج؟\nلو مفيش أعراض، ممكن نتابع بس، وكتير بيتفك لوحده.\nلو فيه صعوبة فى التبول أو التهابات، ممكن كريم لفترة قصيرة.\nنادرًا بنحتاج فك بسيط.\n\n## متعمليش\nمتحاوليش تفكيه بالعافية.\n\n## النظافة\nمية فاترة، وتنشيف لطيف من قدام لورا، وهدوم داخلية قطن.\n\nالكشف بيطمنك وبيحدد إذا كانت محتاجة علاج ولا متابعة.",
      en: "## What is it?\nThe inner lips stick together with a thin membrane, usually between 3 months and 6 years, because hormone levels are low at that age.\n\n## Is it serious?\nUsually not, and it does not affect the future.\n\n## When does it need treatment?\nWithout symptoms, we can simply watch, and it often resolves.\nWith difficulty passing urine or infections, a cream for a short period may help.\nRarely, a simple separation is needed.\n\n## Do not\nDo not try to separate it by force.\n\n## Hygiene\nLukewarm water, gentle drying front to back, and cotton underwear.\n\nThe check reassures you and decides whether treatment or follow-up is needed.",
    },
  },
  {
    slug: 'ingrown-toenail-children',
    date: '2027-12-10',
    title: { ar: "الضفر المدفون عند الأطفال والمراهقين", en: "Ingrown toenails in children and teenagers" },
    excerpt: { ar: "وجع واحمرار جنب ضفر الصباع الكبير. قص الضافر الصح والجزمة المناسبة بيمنعوه.", en: "Pain and redness beside the big toenail. Correct nail cutting and the right shoes prevent it." },
    body: {
      ar: "## الأسباب\nقص الضافر مدور أو قصير جدًا.\nجزمة ضيقة.\nعرق كتير فى الرجل، خصوصًا مع الرياضة.\n\n## العلاج فى البيت\nنقع الرجل فى مية دافية مع ملح مرتين فى اليوم.\nجزمة واسعة أو صندل.\nمتقصش جنب الضافر.\n\n## محتاج كشف\nصديد أو احمرار بيزيد.\nلحمية زايدة جنب الضافر.\nبيرجع تانى بعد ما يخف.\n\n## العلاج فى العيادة\nأحيانًا إزالة جزء صغير من جنب الضافر تحت بنج موضعى، وفى الحالات المتكررة بنمنع الجزء ده يطلع تانى.\n\n## الوقاية\nقص الضافر مستقيم ومش قصير قوى، وجزمة مقاسها صح.",
      en: "## Causes\nCutting the nail rounded or too short.\nTight shoes.\nSweaty feet, especially with sport.\n\n## Home care\nSoak the foot in warm salty water twice a day.\nWide shoes or sandals.\nDo not cut down the side of the nail.\n\n## Needs a check\nPus or spreading redness.\nExtra tissue growing beside the nail.\nIt keeps coming back.\n\n## Treatment in the clinic\nSometimes removing a narrow strip of the nail edge under local anesthetic, and in recurring cases stopping that strip from growing back.\n\n## Prevention\nCut nails straight across and not too short, and wear shoes of the right size.",
    },
  },
  {
    slug: 'home-safety-new-year',
    date: '2027-12-25',
    title: { ar: "بيت آمن للأطفال فى السنة الجديدة: قائمة سريعة", en: "A child-safe home for the new year: a quick checklist" },
    excerpt: { ar: "أغلب الحوادث اللى بنشوفها فى الطوارئ ممكن تتمنع بخطوات بسيطة فى البيت.", en: "Most of the accidents we see in the emergency room can be prevented with simple steps at home." },
    body: {
      ar: "## المطبخ\nأيادى الحلل لجوه، والشاى والقهوة بعيد عن الحافة.\nالمنظفات والكلور فى دولاب مقفول، وفى عبواتها الأصلية.\n\n## الأدوية\nفى مكان عالى ومقفول، ومتقولش للطفل إن الدوا بونبون.\n\n## البطاريات والمغناطيس\nغطا البطاريات مقفول بمسمار، والمغناطيس الصغير بعيد.\n\n## الشبابيك والبلكونات\nحماية للشبابيك، ومفيش كراسى جنب البلكونة.\n\n## الكهربا\nأغطية للفيش، وأسلاك الشواحن بعيد.\n\n## المية\nمتسيبش الطفل لوحده فى البانيو أبدًا، ولا جنب جردل مية.\n\n## الأكل\nالمكسرات والعنب الكامل والفشار خطر تحت 4 سنين.\n\nكل سنة وأطفالكم بخير وأمان، من دكتور خالد صلاح وفريق العيادة.",
      en: "## The kitchen\nPan handles turned in, and tea and coffee away from the edge.\nCleaning products and bleach in a locked cupboard, in their original containers.\n\n## Medicines\nHigh up and locked, and never call medicine sweets.\n\n## Batteries and magnets\nBattery covers screwed shut, and small magnets out of reach.\n\n## Windows and balconies\nWindow guards, and no chairs next to the balcony.\n\n## Electricity\nSocket covers, and charger cables out of reach.\n\n## Water\nNever leave a child alone in the bath or near a bucket of water.\n\n## Food\nNuts, whole grapes and popcorn are dangerous under 4.\n\nWishing your children a safe and healthy new year, from Dr. Khaled Salah and the clinic team.",
    },
  },
]
