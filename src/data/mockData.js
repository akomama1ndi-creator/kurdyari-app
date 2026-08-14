// Static league labels (Sorani names) shown in the tab chips — matched to
// real API-Football league IDs in src/api/footballApi.js.
export const leagues = [
  { id: 'epl', name: 'پرێمیەر لیگ', country: 'ئینگلتەرا' },
  { id: 'laliga', name: 'لالیگا', country: 'ئیسپانیا' },
  { id: 'seriea', name: 'سیری A', country: 'ئیتالیا' },
  { id: 'bundesliga', name: 'بوندس لیگا', country: 'ئەڵمانیا' },
  { id: 'ligue1', name: 'لیگ ١', country: 'فەرەنسا' },
  { id: 'ucl', name: 'چامپیۆنز لیگ', country: 'ئەوروپا' },
  { id: 'uel', name: 'یوروپا لیگ', country: 'ئەوروپا' },
  { id: 'uecl', name: 'کۆنفرانس لیگ', country: 'ئەوروپا' },
];

// News has no free football-news API wired up yet, so this stays as
// placeholder content for now — real headlines are a later step.
export const news = [
  {
    id: 'n1',
    title: 'ڕیال مادرید بە دیاریکردنێکی نوێ خۆی بۆ یاری چوارشەممە ئامادە دەکات',
    summary: 'ڕاهێنەر پێش یاری دژی بایەرن میونیخ باسی دۆخی تیمەکەی کرد.',
    time: '٢ کاتژمێر لەمەوپێش',
  },
  {
    id: 'n2',
    title: 'گۆڕانکاری لە ڕیزی مانچێستەر سیتی بۆ وەرزی هاتوو',
    summary: 'باسی گەڕانەوەی یاریزانێکی ناسراو بۆ ناو یانەکە بڵاو بووەتەوە.',
    time: '٥ کاتژمێر لەمەوپێش',
  },
  {
    id: 'n3',
    title: 'بارسەلۆنا سەرکەوتنێکی بەهێزی تۆمار کرد',
    summary: 'یاریزانانی گەنج جارێکی دیکە کاریگەریان لە ئاست یاریدا نیشاندا.',
    time: 'ڕۆژێک لەمەوپێش',
  },
  {
    id: 'n4',
    title: 'پێشبینی خشتەی کۆتایی بوندس لیگا',
    summary: 'شیکارکاران باس لە ڕکابەری توند لەنێوان بایەرن و لێڤەرکوزن دەکەن.',
    time: 'ڕۆژێک لەمەوپێش',
  },
];
