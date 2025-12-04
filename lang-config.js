<script>
// 언어별 설정 정보
const LANG_CONFIG = {
  ko: {
    code: "ko",
    flag: "🇰🇷",
    name: "한국어 (Korean)",
    helpLabel: "경찰 신고·상담 지원",
    guideLabel: "범죄예방 가이드",
    // TODO: help.html이 언어 파라미터를 지원하면 ?lang=ko 처럼 붙여도 됨
    helpUrl: "https://koreapolkim.github.io/ya_police_/help.html",
    guideUrl: "https://leaflet.e2web.co.kr/view.php?lang=korea",
  },
  en: {
    code: "en",
    flag: "🌐",
    name: "English",
    helpLabel: "Police Help & Consultation",
    guideLabel: "Crime Prevention Guide",
    helpUrl: "https://koreapolkim.github.io/ya_police_/help.html",
    guideUrl: "https://leaflet.e2web.co.kr/view.php?lang=english",
  },
  ja: {
    code: "ja",
    flag: "🇯🇵",
    name: "日本語 (Japanese)",
    helpLabel: "警察への相談・通報サポート",
    guideLabel: "犯罪予防ガイド",
    helpUrl: "https://koreapolkim.github.io/ya_police_/help.html",
    guideUrl: "https://leaflet.e2web.co.kr/view.php?lang=japan",
  },
  zh: {
    code: "zh",
    flag: "🇨🇳",
    name: "中文 (Chinese)",
    helpLabel: "向警方报警与咨询帮助",
    guideLabel: "犯罪预防指南",
    helpUrl: "https://koreapolkim.github.io/ya_police_/help.html",
    guideUrl: "https://leaflet.e2web.co.kr/view.php?lang=china",
  },
  id: {
    code: "id",
    flag: "🇮🇩",
    name: "Bahasa Indonesia",
    helpLabel: "Bantuan laporan & konsultasi polisi",
    guideLabel: "Panduan pencegahan kejahatan",
    helpUrl: "https://koreapolkim.github.io/ya_police_/help.html",
    guideUrl: "https://leaflet.e2web.co.kr/view.php?lang=indonesia",
  },
  uz: {
    code: "uz",
    flag: "🇺🇿",
    name: "O'zbek tili (Uzbek)",
    helpLabel: "Politsiyaga murojaat qilishga yordam",
    guideLabel: "Jinoyatlarning oldini olish qo'llanma",
    helpUrl: "https://koreapolkim.github.io/ya_police_/help.html",
    guideUrl: "https://leaflet.e2web.co.kr/view.php?lang=uzbek",
  },
  tl: {
    code: "tl",
    flag: "🇵🇭",
    name: "Tagalog (Filipino)",
    helpLabel: "Tulong sa pag-report at pag-konsulta sa pulis",
    guideLabel: "Gabay sa pag-iwas sa krimen",
    helpUrl: "https://koreapolkim.github.io/ya_police_/help.html",
    guideUrl: "https://leaflet.e2web.co.kr/view.php?lang=tagalog",
  },
  ru: {
    code: "ru",
    flag: "🇷🇺",
    name: "русский (Russian)",
    helpLabel: "Помощь при обращении в полицию",
    guideLabel: "Памятка по предотвращению преступлений",
    helpUrl: "https://koreapolkim.github.io/ya_police_/help.html",
    guideUrl: "https://leaflet.e2web.co.kr/view.php?lang=russia",
  },
  mn: {
    code: "mn",
    flag: "🇲🇳",
    name: "Монгол хэл (Mongolian)",
    helpLabel: "Цагдаад хандахад туслах",
    guideLabel: "Гэмт хэргээс урьдчилан сэргийлэх гарын авлага",
    helpUrl: "https://koreapolkim.github.io/ya_police_/help.html",
    guideUrl: "https://leaflet.e2web.co.kr/view.php?lang=mongolia",
  },
  vi: {
    code: "vi",
    flag: "🇻🇳",
    name: "Tiếng Việt (Vietnamese)",
    helpLabel: "Hỗ trợ báo cảnh sát và tư vấn",
    guideLabel: "Hướng dẫn phòng chống tội phạm",
    helpUrl: "https://koreapolkim.github.io/ya_police_/help.html",
    guideUrl: "https://leaflet.e2web.co.kr/view.php?lang=vietnam",
  },
  ar: {
    code: "ar",
    flag: "🇸🇦",
    name: "العربية (Arabic)",
    helpLabel: "مساعدة في التواصل مع الشرطة",
    guideLabel: "دليل الوقاية من الجريمة",
    helpUrl: "https://koreapolkim.github.io/ya_police_/help.html",
    guideUrl: "https://leaflet.e2web.co.kr/view.php?lang=arab",
  },
  ne: {
    code: "ne",
    flag: "🇳🇵",
    name: "नेपाली (Nepali)",
    helpLabel: "प्रहरीलाई जानकारी दिन तथा सल्लाह लिन सहयोग",
    guideLabel: "अपराध रोकथाम मार्गदर्शन",
    helpUrl: "https://koreapolkim.github.io/ya_police_/help.html",
    guideUrl: "https://leaflet.e2web.co.kr/view.php?lang=nepal",
  },
  km: {
    code: "km",
    flag: "🇰🇭",
    name: "ភាសាខ្មែរ (Khmer)",
    helpLabel: "ជំនួយក្នុងការទាក់ទងប៉ូលីស",
    guideLabel: "មគ្គុទ្ទេសក៍ការការពាររបឆ្ឆា",
    helpUrl: "https://koreapolkim.github.io/ya_police_/help.html",
    guideUrl: "https://leaflet.e2web.co.kr/view.php?lang=khmer",
  },
  th: {
    code: "th",
    flag: "🇹🇭",
    name: "ไทย (Thai)",
    helpLabel: "ช่วยเหลือการแจ้งความและปรึกษาตำรวจ",
    guideLabel: "คู่มือป้องกันอาชญากรรม",
    helpUrl: "https://koreapolkim.github.io/ya_police_/help.html",
    guideUrl: "https://leaflet.e2web.co.kr/view.php?lang=thailand",
  },
};

// 공통 유틸: URL 파라미터에서 lang 코드 가져오기
function getSelectedLangCode() {
  const params = new URLSearchParams(window.location.search);
  const lang = params.get("lang");
  if (lang && LANG_CONFIG[lang]) return lang;
  return "ko"; // 기본값: 한국어
}
</script>
