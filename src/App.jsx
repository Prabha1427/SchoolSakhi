
import { useEffect, useState } from "react";
import "./App.css";
import { createWorker } from "tesseract.js";
import * as pdfjsLib from "pdfjs-dist";
import PdfWorker from "pdfjs-dist/build/pdf.worker.min.mjs?worker";

pdfjsLib.GlobalWorkerOptions.workerPort = new PdfWorker();
const initialUpdates = [
  {
    id: 1,
    category: "Homework",
    title: "English - Lesson 3",
    details: "Complete the exercises from Lesson 3 in your English textbook.",
    date: new Date().toLocaleDateString()
  }
];

const categories = ["Homework", "Exams", "Holidays", "Fees", "Announcements"];

const translations = {
  English: {
    welcome: "How can I help you today?",
    subtitle: "Your child's school, just a conversation away.",
    description: "Ask about homework, exams, holidays and school updates.",
    placeholder: "Type your question here...",
    ask: "Ask SchoolSakhi",
    voice: "Start speaking",
    listening: "Listening...",
    quick: "QUICK QUESTIONS",
    homework: "Today's homework",
    exams: "Exam details",
    holidays: "School holidays",
    fees: "Fee information",
    response: "SCHOOLSAKHI RESPONSE",
    noAnswer: "Sorry, verified information for this question is not available yet. Please contact your school coordinator.",
    voiceError: "Voice input is not supported in this browser. Please type your question instead.",
    footer: "A trusted bridge between schools and parents.",
    notice: "Notice upload",
    noticeText: "Upload a school notice to keep it handy.",
    choose: "Choose a file",
    clear: "Clear",
    admin: "Admin Dashboard",
    parent: "Parent Assistant",
    updates: "School Updates",
    library: "Notice Library",
    menu: "MENU",
    adminTitle: "School Admin Dashboard",
    adminSubtitle: "Publish verified information for parents.",
    addTitle: "Publish a School Update",
    category: "Update category",
    title: "Update title",
    details: "Update details",
    titlePlaceholder: "Example: Mathematics homework",
    detailsPlaceholder: "Enter the official school information...",
    publish: "Publish Update",
    published: "Published Updates",
    noUpdates: "No updates published yet.",
    official: "Official school update",
    success: "Update published successfully!",
    delete: "Delete",
    selectCategory: "Select category",
    sample: "Demo environment · Sample information"
  },
  తెలుగు: {
    welcome: "ఈరోజు నేను మీకు ఎలా సహాయపడగలను?",
    subtitle: "మీ పిల్లల పాఠశాల సమాచారం ఇప్పుడు మీ మాటల్లోనే.",
    description: "హోంవర్క్, పరీక్షలు, సెలవులు మరియు స్కూల్ అప్‌డేట్స్ గురించి అడగండి.",
    placeholder: "మీ ప్రశ్నను ఇక్కడ టైప్ చేయండి...",
    ask: "ప్రశ్న అడగండి",
    voice: "మాట్లాడండి",
    listening: "వింటున్నాను...",
    quick: "త్వరిత ప్రశ్నలు",
    homework: "ఈరోజు హోంవర్క్",
    exams: "పరీక్షల వివరాలు",
    holidays: "స్కూల్ సెలవులు",
    fees: "ఫీజు వివరాలు",
    response: "SCHOOLSAKHI సమాధానం",
    noAnswer: "ఈ ప్రశ్నకు ధృవీకరించిన సమాచారం అందుబాటులో లేదు. దయచేసి స్కూల్ కోఆర్డినేటర్‌ను సంప్రదించండి.",
    voiceError: "ఈ బ్రౌజర్‌లో వాయిస్ సదుపాయం అందుబాటులో లేదు. దయచేసి మీ ప్రశ్నను టైప్ చేయండి.",
    footer: "పాఠశాలలకు, తల్లిదండ్రులకు మధ్య నమ్మకమైన వారధి.",
    notice: "నోటీస్ అప్‌లోడ్",
    noticeText: "స్కూల్ నోటీస్‌ను ఇక్కడ అప్‌లోడ్ చేయండి.",
    choose: "ఫైల్ ఎంచుకోండి",
    clear: "తొలగించండి",
    admin: "అడ్మిన్ డాష్‌బోర్డ్",
    parent: "పేరెంట్ అసిస్టెంట్",
    updates: "స్కూల్ అప్‌డేట్స్",
    library: "నోటీస్ లైబ్రరీ",
    menu: "మెనూ",
    adminTitle: "స్కూల్ అడ్మిన్ డాష్‌బోర్డ్",
    adminSubtitle: "తల్లిదండ్రుల కోసం ధృవీకరించిన సమాచారాన్ని ప్రచురించండి.",
    addTitle: "స్కూల్ అప్‌డేట్ ప్రచురించండి",
    category: "అప్‌డేట్ రకం",
    title: "అప్‌డేట్ శీర్షిక",
    details: "వివరాలు",
    titlePlaceholder: "ఉదాహరణ: మ్యాథ్స్ హోంవర్క్",
    detailsPlaceholder: "అధికారిక స్కూల్ సమాచారాన్ని నమోదు చేయండి...",
    publish: "అప్‌డేట్ ప్రచురించండి",
    published: "ప్రచురించిన అప్‌డేట్స్",
    noUpdates: "ఇంకా ఎలాంటి అప్‌డేట్స్ ప్రచురించలేదు.",
    official: "అధికారిక స్కూల్ అప్‌డేట్",
    success: "అప్‌డేట్ విజయవంతంగా ప్రచురించబడింది!",
    delete: "తొలగించండి",
    selectCategory: "వర్గాన్ని ఎంచుకోండి",
    sample: "డెమో వాతావరణం · నమూనా సమాచారం"
  },
  हिंदी: {
    welcome: "आज मैं आपकी कैसे मदद कर सकती हूँ?",
    subtitle: "आपके बच्चे के स्कूल की जानकारी, अब आपकी भाषा में।",
    description: "होमवर्क, परीक्षा, छुट्टियों और स्कूल की जानकारी पूछें।",
    placeholder: "अपना सवाल यहाँ लिखें...",
    ask: "सवाल पूछें",
    voice: "बोलना शुरू करें",
    listening: "सुन रही हूँ...",
    quick: "जल्दी सवाल पूछें",
    homework: "आज का गृहकार्य",
    exams: "परीक्षा की जानकारी",
    holidays: "स्कूल की छुट्टियाँ",
    fees: "फीस की जानकारी",
    response: "SCHOOLSAKHI का जवाब",
    noAnswer: "इस सवाल की सत्यापित जानकारी उपलब्ध नहीं है। कृपया स्कूल समन्वयक से संपर्क करें।",
    voiceError: "इस ब्राउज़र में वॉइस सुविधा उपलब्ध नहीं है। कृपया अपना सवाल टाइप करें।",
    footer: "स्कूल और अभिभावकों के बीच एक भरोसेमंद सेतु।",
    notice: "नोटिस अपलोड",
    noticeText: "स्कूल का नोटिस यहाँ अपलोड करें।",
    choose: "फ़ाइल चुनें",
    clear: "हटाएँ",
    admin: "एडमिन डैशबोर्ड",
    parent: "अभिभावक सहायक",
    updates: "स्कूल अपडेट",
    library: "नोटिस लाइब्रेरी",
    menu: "मेन्यू",
    adminTitle: "स्कूल एडमिन डैशबोर्ड",
    adminSubtitle: "अभिभावकों के लिए सत्यापित जानकारी प्रकाशित करें।",
    addTitle: "स्कूल अपडेट प्रकाशित करें",
    category: "अपडेट श्रेणी",
    title: "अपडेट का शीर्षक",
    details: "अपडेट का विवरण",
    titlePlaceholder: "उदाहरण: गणित का गृहकार्य",
    detailsPlaceholder: "आधिकारिक स्कूल जानकारी लिखें...",
    publish: "अपडेट प्रकाशित करें",
    published: "प्रकाशित अपडेट",
    noUpdates: "अभी तक कोई अपडेट प्रकाशित नहीं हुआ है।",
    official: "आधिकारिक स्कूल अपडेट",
    success: "अपडेट सफलतापूर्वक प्रकाशित हुआ!",
    delete: "हटाएँ",
    selectCategory: "श्रेणी चुनें",
    sample: "डेमो वातावरण · नमूना जानकारी"
  }
};

const categoryKeywords = {
  Homework: ["homework", "assignment", "హోంవర్క్", "పని", "गृहकार्य"],
  Exams: ["exam", "test", "timetable", "పరీక్ష", "టైమ్‌టేబుల్", "परीक्षा"],
  Holidays: ["holiday", "leave", "vacation", "సెలవు", "छुट्टी"],
  Fees: ["fee", "fees", "payment", "ఫీజు", "చెల్లింపు", "फीस"],
  Announcements: ["announcement", "notice", "meeting", "ప్రకటన", "నోటీస్", "सूचना"]
};

function App() {
  const [language, setLanguage] = useState("English");
  const [page, setPage] = useState("parent");
  // Admin authentication
const [adminToken, setAdminToken] = useState(
  () => sessionStorage.getItem("schoolsakhi_admin_token") || ""
);
const [adminPassword, setAdminPassword] = useState("");
const [loginError, setLoginError] = useState("");
const [adminLoading, setAdminLoading] = useState(false);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [listening, setListening] = useState(false);
  const [file, setFile] = useState(null);
  const [updates, setUpdates] = useState([]);
const [updatesLoading, setUpdatesLoading] = useState(false);
// Notifications
const [notifications, setNotifications] = useState([]);
const [notificationsOpen, setNotificationsOpen] = useState(false);
const [notificationsLoading, setNotificationsLoading] = useState(false);
// School Diary
const schoolClasses = [
  "LKG", "UKG",
  "Class 1", "Class 2", "Class 3", "Class 4", "Class 5",
  "Class 6", "Class 7", "Class 8", "Class 9", "Class 10"
];

const [diaryEntries, setDiaryEntries] = useState([]);
const [diaryLoading, setDiaryLoading] = useState(false);
const [selectedClass, setSelectedClass] = useState("LKG");

const [diaryDate, setDiaryDate] = useState(
  new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(new Date())
);

const [diaryActivities, setDiaryActivities] = useState("");
const [diaryHomework, setDiaryHomework] = useState("");
const [diaryTeacherNote, setDiaryTeacherNote] = useState("");
const [diarySuccess, setDiarySuccess] = useState("");
// School Information
const emptySchoolInfo = {
  schoolName: "",
  address: "",
  phone: "",
  email: "",
  openingTime: "",
  closingTime: "",
  academicYear: "",
  holidayCalendar: "",
  principalMessage: ""
};

const [schoolInfo, setSchoolInfo] = useState(emptySchoolInfo);
const [schoolInfoLoading, setSchoolInfoLoading] = useState(false);
const [schoolInfoSaving, setSchoolInfoSaving] = useState(false);
const [schoolInfoMessage, setSchoolInfoMessage] = useState("");
  const [category, setCategory] = useState("Homework");
  const [updateTitle, setUpdateTitle] = useState("");
  const [updateDetails, setUpdateDetails] = useState("");
  const [success, setSuccess] = useState("");
  const [noticeText, setNoticeText] = useState("");
  const [noticeLoading, setNoticeLoading] = useState(false);
  const [noticeError, setNoticeError] = useState("");
  const [noticeExplanation, setNoticeExplanation] = useState("");
  const [noticeQuestion, setNoticeQuestion] = useState("");
  const [noticeAnswer, setNoticeAnswer] = useState("");
  const [questionLoading, setQuestionLoading] = useState(false);
  const [chatLoading, setChatLoading] = useState(false);
  const [messages, setMessages] = useState([]);
  const t = translations[language];
  const unreadCount = notifications.filter((item) => !item.read).length;
  // Load official school updates from the backend
  async function fetchUpdates() {
    setUpdatesLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/updates");
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to load updates.");
      }

      setUpdates(data.updates || []);
    } catch (error) {
      console.error("Loading updates error:", error);
    } finally {
      setUpdatesLoading(false);
    }
  }
// Load notifications for the selected class
async function fetchNotifications() {
  setNotificationsLoading(true);

  try {
    const response = await fetch(
      `http://localhost:5000/api/notifications?schoolClass=${encodeURIComponent(selectedClass)}`
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Unable to load notifications.");
    }

    setNotifications(data.notifications || []);
  } catch (error) {
    console.error("Loading notifications error:", error);
  } finally {
    setNotificationsLoading(false);
  }
}

// Mark notification as read
async function markNotificationRead(id) {
  try {
    const response = await fetch(
      `http://localhost:5000/api/notifications/${encodeURIComponent(id)}/read`,
      { method: "PATCH" }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Unable to update notification.");
    }

    setNotifications((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, read: true } : item
      )
    );
  } catch (error) {
    console.error("Mark notification read error:", error);
  }
}
// Load School Diary entries
async function fetchDiary() {
  setDiaryLoading(true);

  try {
    const response = await fetch("http://localhost:5000/api/diary");
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Unable to load diary.");
    }

    setDiaryEntries(data.entries || []);
  } catch (error) {
    console.error("Loading diary error:", error);
  } finally {
    setDiaryLoading(false);
  }
}
// Load School Information
async function fetchSchoolInfo() {
  setSchoolInfoLoading(true);

  try {
    const response = await fetch("http://localhost:5000/api/school-info");
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Unable to load school information.");
    }

    setSchoolInfo({
      ...emptySchoolInfo,
      ...(data.schoolInfo || {})
    });
  } catch (error) {
    console.error("Loading school information error:", error);
    setSchoolInfoMessage(error.message);
  } finally {
    setSchoolInfoLoading(false);
  }
}

// Save School Information (admin only)
async function saveSchoolInfo(event) {
  event.preventDefault();

  if (!adminToken) {
    setSchoolInfoMessage("Please log in as admin.");
    return;
  }

  setSchoolInfoSaving(true);
  setSchoolInfoMessage("");

  try {
    const response = await fetch(
      "http://localhost:5000/api/admin/school-info",
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${adminToken}`
        },
        body: JSON.stringify(schoolInfo)
      }
    );

    const data = await response.json();

    if (response.status === 401) {
      adminLogout();
      setLoginError(data.error || "Please log in again.");
      return;
    }

    if (!response.ok) {
      throw new Error(data.error || "Unable to save school information.");
    }

    setSchoolInfo({
      ...emptySchoolInfo,
      ...(data.schoolInfo || {})
    });

    setSchoolInfoMessage("School information saved successfully!");
  } catch (error) {
    setSchoolInfoMessage(error.message);
  } finally {
    setSchoolInfoSaving(false);
  }
}
  // Load updates when SchoolSakhi opens
  useEffect(() => {
    fetchUpdates();
  }, []);
useEffect(() => {
  fetchDiary();
}, []);
useEffect(() => {
  fetchSchoolInfo();
}, []);
useEffect(() => {
  fetchNotifications();
}, [selectedClass]);
  // Admin login
  async function adminLogin(event) {
    event.preventDefault();

    if (!adminPassword.trim() || adminLoading) return;

    setAdminLoading(true);
    setLoginError("");

    try {
      const response = await fetch("http://localhost:5000/api/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          password: adminPassword,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Admin login failed.");
      }

      sessionStorage.setItem("schoolsakhi_admin_token", data.token);
      setAdminToken(data.token);
      setAdminPassword("");
      setLoginError("");
      setSuccess("");
      await fetchUpdates();
      setPage("admin");
    } catch (error) {
      setLoginError(error.message || "Unable to log in.");
    } finally {
      setAdminLoading(false);
    }
  }

  // Admin logout
  function adminLogout() {
    sessionStorage.removeItem("schoolsakhi_admin_token");
    setAdminToken("");
    setAdminPassword("");
    setLoginError("");
    setSuccess("");
    setPage("parent");
  }

  // Visual-only cursor spotlight. This does not interact with the backend.
  useEffect(() => {
    const handlePointerMove = (event) => {
      document.documentElement.style.setProperty("--pointer-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--pointer-y", `${event.clientY}px`);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);


  function findAnswer(text) {
    const normalized = text.toLowerCase();

    const matchedCategory = Object.keys(categoryKeywords).find((key) =>
      categoryKeywords[key].some((word) => normalized.includes(word))
    );

    if (!matchedCategory) return t.noAnswer;

    const latestUpdate = [...updates].reverse().find(
      (item) => item.category === matchedCategory
    );

    if (!latestUpdate) return t.noAnswer;

    return `${latestUpdate.title}. ${latestUpdate.details}`;
  }

  



async function askQuestion(customQuestion = question) {
  const currentQuestion = customQuestion.trim();

  if (!currentQuestion || chatLoading) return;

  setQuestion("");
  setChatLoading(true);
  window.speechSynthesis?.cancel();

  try {
    const response = await fetch("http://localhost:5000/api/ask-question", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        question: currentQuestion,
        updates: updates,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Unable to get an answer.");
    }

    const result = data.answer;

    setMessages((previous) => [
      ...previous,
      {
        id: Date.now(),
        question: currentQuestion,
        answer: result,
      },
    ]);

    setAnswer(result);

  } catch (error) {
    console.error("Parent assistant error:", error);

    const errorMessage = error.message || "Something went wrong.";

    setMessages((previous) => [
      ...previous,
      {
        id: Date.now(),
        question: currentQuestion,
        answer: errorMessage,
      },
    ]);

    setAnswer(errorMessage);

  } finally {
    setChatLoading(false);
  }
}





  function startVoiceInput() {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setAnswer(t.voiceError);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang =
      language === "తెలుగు" ? "te-IN" :
      language === "हिंदी" ? "hi-IN" : "en-IN";
    recognition.interimResults = false;

    recognition.onstart = () => setListening(true);
    recognition.onend = () => setListening(false);
    recognition.onerror = () => {
      setListening(false);
      setAnswer(t.voiceError);
    };
    recognition.onresult = (event) => {
      const spokenText = event.results[0][0].transcript;
      setQuestion(spokenText);
      askQuestion(spokenText);
    };

    recognition.start();
  }


async function speakAnswer() {
  let text = "";

  if (typeof answer === "string") {
    text = answer;
  } else if (answer && typeof answer === "object") {
    text = answer.answer || answer.text || answer.message || "";
  }

  // Remove Markdown symbols before speaking
  text = text
    .replace(/\\\*/g, "")
    .replace(/\*/g, "")
    .replace(/\\_/g, "")
    .replace(/_/g, "")
    .replace(/#{1,6}\s?/g, "")
    .replace(/```[\s\S]*?```/g, "")
    .replace(/`/g, "")
    .replace(/\s+/g, " ")
    .trim();

  if (!text) {
    alert("No answer available to read.");
    return;
  }

  const isTelugu = /[\u0C00-\u0C7F]/.test(text);
  const isHindi = /[\u0900-\u097F]/.test(text);

  // Stop previous speech
  window.speechSynthesis.cancel();

  if (isTelugu) {
    try {
      const response = await fetch("http://localhost:5000/api/tts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text }),
      });

      if (!response.ok) {
        throw new Error("Telugu voice generation failed.");
      }

      const audioBlob = await response.blob();
      const audioUrl = URL.createObjectURL(audioBlob);
      const audio = new Audio(audioUrl);

      audio.onended = () => URL.revokeObjectURL(audioUrl);

      audio.onerror = () => {
        URL.revokeObjectURL(audioUrl);
        alert("Unable to play Telugu audio.");
      };

      await audio.play();

    } catch (error) {
      console.error("Telugu voice error:", error);
      alert("Unable to generate Telugu voice. Please try again.");
    }

    return;
  }

  // Existing English and Hindi browser voices
  const language = isHindi ? "hi-IN" : "en-IN";

  const preferredNames = isHindi
    ? ["Google हिन्दी"]
    : ["Microsoft Heera", "Microsoft Ravi"];

  function startSpeaking() {
    const availableVoices = window.speechSynthesis.getVoices();

    const selectedVoice =
      availableVoices.find(
        (v) =>
          v.lang.toLowerCase() === language.toLowerCase() &&
          preferredNames.some((name) =>
            v.name.toLowerCase().includes(name.toLowerCase())
          )
      ) ||
      availableVoices.find(
        (v) => v.lang.toLowerCase() === language.toLowerCase()
      );

    if (!selectedVoice) {
      alert(`${language} voice is not available in this browser.`);
      return;
    }

    const speech = new SpeechSynthesisUtterance(text);
    speech.voice = selectedVoice;
    speech.lang = language;
    speech.rate = 0.9;
    speech.pitch = 1;
    speech.volume = 1;

    window.speechSynthesis.speak(speech);
  }

  const voices = window.speechSynthesis.getVoices();

  if (voices.length > 0) {
    startSpeaking();
  } else {
    window.speechSynthesis.onvoiceschanged = () => {
      window.speechSynthesis.onvoiceschanged = null;
      startSpeaking();
    };
  }
}




  async function readNotice(selectedFile) {
  if (!selectedFile) return;

  setNoticeLoading(true);
  setNoticeText("");
  setNoticeError("");

  try {
    let extractedText = "";

    if (selectedFile.type === "application/pdf") {
      

      const data = await selectedFile.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data }).promise;

      for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
        const page = await pdf.getPage(pageNumber);
        const content = await page.getTextContent();

        extractedText += content.items
          .map((item) => item.str)
          .join(" ") + "\n";
      }
    } else if (
      ["image/jpeg", "image/png", "image/jpg"].includes(selectedFile.type)
    ) {
      const worker = await createWorker(
        language === "తెలుగు" ? "tel" :
        language === "हिंदी" ? "hin" : "eng"
      );

      const result = await worker.recognize(selectedFile);
      extractedText = result.data.text;
      await worker.terminate();
    } else {
      throw new Error("Please upload a PDF, JPG or PNG file.");
    }

    if (!extractedText.trim()) {
      throw new Error("No readable text found in this notice.");
    }

    setNoticeText(extractedText);
    const lowerText = extractedText.toLowerCase();
    

const response = await fetch("http://localhost:5000/api/explain-notice", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    noticeText: extractedText,
    language: language,
  }),
});

const data = await response.json();

if (!response.ok) {
  throw new Error(data.error || "Could not explain the notice.");
}

setNoticeExplanation(
  data.explanation
    .replace(/\*\*/g, "")
    .replace(/\*/g, "")
    .replace(/\\n/g, "\n")
);


  } catch (error) {
    console.error(error);
    setNoticeError(error.message || "Could not read this notice.");
  } finally {
    setNoticeLoading(false);
  }
 }

async function askNoticeQuestion() {
  if (!noticeText.trim() || !noticeQuestion.trim()) return;

  setQuestionLoading(true);
  setNoticeAnswer("");

  try {
    const response = await fetch(
      "http://localhost:5000/api/ask-notice",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          noticeText: noticeText,
          question: noticeQuestion,
          language: language,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Unable to answer your question.");
    }

    setNoticeAnswer(data.answer);
  } catch (error) {
    setNoticeAnswer(error.message || "Something went wrong.");
  } finally {
    setQuestionLoading(false);
  }
}
  
async function publishUpdate(event) {
  event.preventDefault();

  if (!updateTitle.trim() || !updateDetails.trim()) {
    setSuccess("Please enter both title and details.");
    return;
  }

  try {
    const response = await fetch("http://localhost:5000/api/admin/updates", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({
        category,
        title: updateTitle.trim(),
        details: updateDetails.trim(),
      }),
    });

    const data = await response.json();

    if (response.status === 401) {
      adminLogout();
      setLoginError(data.error || "Please log in again.");
      return;
    }

    if (!response.ok) {
      throw new Error(data.error || "Unable to publish update.");
    }

    setUpdateTitle("");
    setUpdateDetails("");
    setSuccess(t.success);
    await fetchUpdates();

  } catch (error) {
    setSuccess(error.message);
  }
}

  
async function deleteUpdate(id) {
  try {
    const response = await fetch(
      `http://localhost:5000/api/admin/updates/${encodeURIComponent(id)}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${adminToken}`,
        },
      }
    );

    const data = await response.json();

    if (response.status === 401) {
      adminLogout();
      setLoginError(data.error || "Admin login required.");
      return;
    }

    if (!response.ok) {
      throw new Error(data.error || "Unable to delete update.");
    }

    await fetchUpdates();

  } catch (error) {
    setSuccess(error.message);
  }
}

// Publish a School Diary entry (admin only)
async function publishDiary(event) {
  event.preventDefault();

  if (!adminToken) {
    setDiarySuccess("Please log in as admin.");
    return;
  }

  try {
    const response = await fetch("http://localhost:5000/api/admin/diary", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${adminToken}`
      },
      body: JSON.stringify({
        schoolClass: selectedClass,
        date: diaryDate,
        activities: diaryActivities,
        homework: diaryHomework,
        teacherNote: diaryTeacherNote
      })
    });

    const data = await response.json();

    if (response.status === 401) {
      adminLogout();
      setDiarySuccess(data.error || "Please log in again.");
      return;
    }

    if (!response.ok) {
      throw new Error(data.error || "Unable to publish diary.");
    }

    setDiaryActivities("");
    setDiaryHomework("");
    setDiaryTeacherNote("");
    setDiarySuccess("Diary entry published successfully!");

    await fetchDiary();
  } catch (error) {
    setDiarySuccess(error.message);
  }
}

// Delete a School Diary entry (admin only)
async function deleteDiary(id) {
  try {
    const response = await fetch(
      `http://localhost:5000/api/admin/diary/${encodeURIComponent(id)}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${adminToken}`
        }
      }
    );

    const data = await response.json();

    if (response.status === 401) {
      adminLogout();
      setDiarySuccess(data.error || "Please log in again.");
      return;
    }

    if (!response.ok) {
      throw new Error(data.error || "Unable to delete diary entry.");
    }

    setDiarySuccess("Diary entry deleted.");
    await fetchDiary();
  } catch (error) {
    setDiarySuccess(error.message);
  }
}
  
  function clearConversation() {
  setQuestion("");
  setAnswer("");
  setMessages([]);
  setChatLoading(false);
  window.speechSynthesis?.cancel();
}


  const quickQuestions = [
    { label: t.homework, value: "What is today's homework?", icon: "✎" },
    { label: t.exams, value: "Tell me about exams", icon: "▤" },
    { label: t.holidays, value: "When are school holidays?", icon: "☼" },
    { label: t.fees, value: "Tell me about school fees", icon: "₹" }
  ];

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">S</div>
          <div>
            <h2>SchoolSakhi</h2>
            <span>YOUR SCHOOL COMPANION</span>
          </div>
        </div>

        <div className="side-label">{t.menu}</div>

        <button className={`side-link ${page === "parent" ? "active" : ""}`} onClick={() => setPage("parent")}>
          <span>⌂</span>{t.parent}
        </button>

        <button className={`side-link ${page === "admin" ? "active" : ""}`} onClick={() => { setPage("admin"); setSuccess(""); }}>
          <span>▣</span>{t.admin}
        </button>

        <button className={`side-link ${page === "updates" ? "active" : ""}`} onClick={() => setPage("updates")}>
          <span>▤</span>{t.updates}
        </button>
        
        <button
  className={`side-link ${page === "diary" ? "active" : ""}`}
  onClick={() => setPage("diary")}
>
  <span>▧</span> School Diary
</button>
<button
  className={`side-link ${page === "schoolInfo" ? "active" : ""}`}
  onClick={() => setPage("schoolInfo")}
>
  <span>ⓘ</span> School Information
</button>
        <button className={`side-link ${page === "library" ? "active" : ""}`} onClick={() => setPage("library")}>
          <span>◷</span>{t.library}
        </button>
        
{adminToken && (
  <button
    className="side-link"
    onClick={adminLogout}
  >
    <span>↪</span> Logout
  </button>
)}

        <div className="sidebar-bottom">
          <div className="trust-icon">✓</div>
          <p>Information you can trust.</p>
          <span>Only verified school updates should be treated as official.</span>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb">
  Workspace <span>/</span> {
    page === "admin" ? t.admin :
    page === "parent" ? t.parent :
    page === "updates" ? t.updates :
    page === "diary" ? "School Diary" :
page === "schoolInfo" ? "School Information" :
t.library
  }
</div>
          <div className="top-actions">
  <div className="notification-wrapper">
    <button
      className="notification-bell"
      type="button"
      onClick={() => {
        setNotificationsOpen((previous) => !previous);
        fetchNotifications();
      }}
      aria-label="Notifications"
    >
      ♧
      {unreadCount > 0 && (
        <span className="notification-count">
          {unreadCount > 9 ? "9+" : unreadCount}
        </span>
      )}
    </button>

    {notificationsOpen && (
      <div className="notification-panel">
        <div className="notification-panel-heading">
          <h3>Notifications</h3>
          <button
            type="button"
            onClick={() => setNotificationsOpen(false)}
          >
            ×
          </button>
        </div>

        {notificationsLoading ? (
          <p className="notification-empty">Loading notifications...</p>
        ) : notifications.length === 0 ? (
          <p className="notification-empty">
            You're all caught up. No notifications yet.
          </p>
        ) : (
          <div className="notification-list">
            {notifications.map((item) => (
              <button
                type="button"
                className={`notification-item ${item.read ? "" : "unread"}`}
                key={item.id}
                onClick={async () => {
                  if (!item.read) {
                    await markNotificationRead(item.id);
                  }

                  setNotificationsOpen(false);

                  if (item.type === "diary") {
                    setPage("diary");
                    if (item.schoolClass) {
                      setSelectedClass(item.schoolClass);
                    }
                  } else {
                    setPage("updates");
                  }
                }}
              >
                <span className="notification-item-icon">
                  {item.type === "diary" ? "▧" : "▤"}
                </span>

                <span className="notification-item-content">
                  <strong>{item.title}</strong>
                  <span>{item.message}</span>
                  <small>
                    {new Date(item.createdAt).toLocaleString("en-IN")}
                  </small>
                </span>

                {!item.read && (
                  <span className="notification-unread-dot"></span>
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    )}
  </div>

  <span className="status-dot"></span>
            <span className="status-text">Demo environment</span>
            <select value={language} onChange={(e) => { setLanguage(e.target.value); setAnswer(""); }} aria-label="Choose language">
              <option value="English">English</option>
              <option value="తెలుగు">తెలుగు</option>
              <option value="हिंदी">हिंदी</option>
            </select>
          </div>
        </header>

        {page === "parent" && (
          <>
            <section className="hero">
              <div className="eyebrow"><span></span> INCLUSIVE EDUCATION · MADE ACCESSIBLE</div>
              <h1>{t.welcome}</h1>
              <p>{t.subtitle}</p>
              <div className="hero-note">{t.description}</div>
            </section>

            <section className="assistant-card">
              <div className="assistant-heading">
                <div className="assistant-avatar">S</div>
                <div>
                  <h3>SchoolSakhi Assistant</h3>
                  <p><span className="status-dot"></span> Ready to help you</p>
                </div>
                <div className="secure-label">✦ Parent support</div>
              </div>

              





              <form className="question-form" onSubmit={(e) => { e.preventDefault(); askQuestion(); }}>
                <input value={question} onChange={(e) => setQuestion(e.target.value)} placeholder={t.placeholder} aria-label="Ask a question" />
                <button type="button" className={`mic-button ${listening ? "is-listening" : ""}`} onClick={startVoiceInput} title={t.voice}>
                  {listening ? "◉" : "🎙"}
                </button>
                <button type="submit" className="ask-button">{t.ask} <span>→</span></button>
              </form>
                            <div className="conversation-area">
                {messages.length === 0 && !chatLoading ? (
                  <div className="empty-state">
                    <div className="chat-symbol">✧</div>
                    <h3>Ask. Understand. Stay informed.</h3>
                    <p>Your school information assistant is ready.</p>
                  </div>
                ) : (
                  <div className="chat-messages">
                    {messages.map((message) => (
                      <div className="chat-pair" key={message.id}>
                        <div className="user-message">
                          <div className="message-label">You</div>
                          <div className="user-bubble">{message.question}</div>
                        </div>

                        <div className="assistant-message">
                          <div className="chat-assistant-heading">
                            <span className="chat-assistant-avatar">✧</span>
                            <span>SchoolSakhi</span>
                          </div>
                          <div className="assistant-bubble">
                            <p>{(message.answer || "")
  .replace(/\*\*(.*?)\*\*/g, "$1")
  .replace(/\*(.*?)\*/g, "$1")
  .replace(/\\\*/g, "")}</p>
                          </div>
                        </div>
                      </div>
                    ))}

                    {chatLoading && (
                      <div className="chat-loading">
                        <div className="loading-dots">
                          <span></span>
                          <span></span>
                          <span></span>
                        </div>
                        <p>SchoolSakhi is thinking...</p>
                      </div>
                    )}

                    {messages.length > 0 && !chatLoading && (
                      <div className="answer-actions">
                        <button className="listen-button" onClick={speakAnswer}>
                          ▶ Listen to latest answer
                        </button>
                        <button className="clear-button" onClick={clearConversation}>
                          {t.clear}
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
              <div className="input-hint">You can type or use your microphone to ask a question.</div>
            </section>

            <section className="quick-section">
              <div className="section-heading">
                <div>
                  <span className="section-kicker">{t.quick}</span>
                  <h2>What would you like to know?</h2>
                </div>
                <span className="small-caption">SELECT A TOPIC</span>
              </div>
              <div className="quick-grid">
                {quickQuestions.map((item) => (
                  <button className="quick-card" key={item.label} onClick={() => askQuestion(item.value)}>
                    <span className="quick-icon">{item.icon}</span>
                    <span>{item.label}</span>
                    <span className="quick-arrow">↗</span>
                  </button>
                ))}
              </div>
            </section>

            <section className="notice-card">
  <div className="notice-icon">▧</div>

  <div className="notice-copy">
    <h3>{t.notice}</h3>
    <p>{t.noticeText}</p>
    <span>PDF, JPG or PNG · Optional</span>

    {file && <div className="file-name">{file.name}</div>}
  </div>

  <label className="upload-button">
    {t.choose}
    <input
      type="file"
      accept=".pdf,.jpg,.jpeg,.png"
      onChange={(e) => {
        const selected = e.target.files?.[0];
        setFile(selected || null);
        if (selected) readNotice(selected);
      }}
    />
  </label>

  {noticeLoading && <p>Reading your notice... Please wait.</p>}
  {noticeError && <p className="notice-error">{noticeError}</p>}

  {noticeText && (
    <div className="notice-result">
      <span className="notice-warning">
        Parent-uploaded notice · Not officially verified
      </span>
      <h4>Extracted Notice Text</h4>
      <pre>{noticeText}</pre>
      <h4>Notice Explanation</h4>
      <p>{noticeExplanation}</p>

<div className="notice-questions">
  <h4>Ask SchoolSakhi about this notice</h4>

  <input
    type="text"
    placeholder="Ask a question about this notice..."
    value={noticeQuestion}
    onChange={(e) => setNoticeQuestion(e.target.value)}
    className="admin-input"
  />

  <button
    className="publish-button"
    onClick={askNoticeQuestion}
    disabled={questionLoading || !noticeQuestion.trim()}
  >
    {questionLoading ? "Finding answer..." : "Ask Question"}
  </button>

  {noticeAnswer && (
    <div className="notice-answer">
      <strong>SchoolSakhi's Answer</strong>
      <p>{noticeAnswer}</p>
    </div>
  )}
</div>

    </div>
  )}
</section>
          </>
        )}

        
{page === "admin" && (
  <section className="admin-page">
    {!adminToken ? (
      <>
        <div className="hero">
          <div className="eyebrow"><span></span> RESTRICTED ACCESS</div>
          <h1>Admin Login</h1>
          <p>Authorized school administrators only.</p>
        </div>

        <form className="admin-form" onSubmit={adminLogin}>
          <div className="admin-form-heading">
            <div className="notice-icon">▣</div>
            <div>
              <h2>School Administrator</h2>
              <p>Enter your admin password to continue.</p>
            </div>
          </div>

          <label>Admin Password</label>
          <input
            className="admin-input"
            type="password"
            value={adminPassword}
            onChange={(e) => setAdminPassword(e.target.value)}
            placeholder="Enter admin password"
            required
          />

          {loginError && (
            <p className="notice-error">{loginError}</p>
          )}

          <button
            className="publish-button"
            type="submit"
            disabled={adminLoading}
          >
            {adminLoading ? "Verifying..." : "Login to Dashboard →"}
          </button>
        </form>
      </>
    ) : (
      <>
        <div className="hero">
          <div className="eyebrow"><span></span> SCHOOL MANAGEMENT</div>
          <h1>{t.adminTitle}</h1>
          <p>{t.adminSubtitle}</p>
        </div>

        <form className="admin-form" onSubmit={publishUpdate}>
          <div className="admin-form-heading">
            <div className="notice-icon">✎</div>
            <div>
              <h2>{t.addTitle}</h2>
              <p>{t.sample}</p>
            </div>
          </div>

          <label>{t.category}</label>
          <select
            className="admin-input"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>

          <label>{t.title}</label>
          <input
            className="admin-input"
            value={updateTitle}
            onChange={(e) => setUpdateTitle(e.target.value)}
            placeholder={t.titlePlaceholder}
          />

          <label>{t.details}</label>
          <textarea
            className="admin-input admin-textarea"
            value={updateDetails}
            onChange={(e) => setUpdateDetails(e.target.value)}
            placeholder={t.detailsPlaceholder}
            rows="5"
          />

          <button className="publish-button" type="submit">
            {t.publish} →
          </button>

          {success && <p className="success-message">{success}</p>}
        </form>
        <form className="admin-form" onSubmit={publishDiary}>
  <div className="admin-form-heading">
    <div className="notice-icon">▧</div>
    <div>
      <h2>Publish School Diary</h2>
      <p>Add daily activities and homework for a class.</p>
    </div>
  </div>

  <label>Select Class</label>
  <select
    className="admin-input"
    value={selectedClass}
    onChange={(e) => setSelectedClass(e.target.value)}
  >
    {schoolClasses.map((item) => (
      <option key={item} value={item}>{item}</option>
    ))}
  </select>

  <label>Diary Date</label>
  <input
    className="admin-input"
    type="date"
    value={diaryDate}
    onChange={(e) => setDiaryDate(e.target.value)}
    required
  />

  <label>Today's Activities</label>
  <textarea
    className="admin-input admin-textarea"
    value={diaryActivities}
    onChange={(e) => setDiaryActivities(e.target.value)}
    placeholder="Enter today's classroom activities..."
    rows="3"
    required
  />

  <label>Homework</label>
  <textarea
    className="admin-input admin-textarea"
    value={diaryHomework}
    onChange={(e) => setDiaryHomework(e.target.value)}
    placeholder="Enter homework for students..."
    rows="3"
  />

  <label>Teacher's Note</label>
  <textarea
    className="admin-input admin-textarea"
    value={diaryTeacherNote}
    onChange={(e) => setDiaryTeacherNote(e.target.value)}
    placeholder="Any important message for parents..."
    rows="3"
  />

  <button className="publish-button" type="submit">
    Publish Diary →
  </button>

  {diarySuccess && (
    <p className="success-message">{diarySuccess}</p>
  )}
</form>
<form className="admin-form" onSubmit={saveSchoolInfo}>
  <div className="admin-form-heading">
    <div className="notice-icon">ⓘ</div>
    <div>
      <h2>Edit School Information</h2>
      <p>Enter officially verified school details for parents.</p>
    </div>
  </div>

  <label>School Name</label>
  <input
    className="admin-input"
    value={schoolInfo.schoolName}
    onChange={(e) => setSchoolInfo({
      ...schoolInfo,
      schoolName: e.target.value
    })}
    placeholder="Enter official school name"
  />

  <label>School Address</label>
  <textarea
    className="admin-input admin-textarea"
    rows="3"
    value={schoolInfo.address}
    onChange={(e) => setSchoolInfo({
      ...schoolInfo,
      address: e.target.value
    })}
    placeholder="Enter school address"
  />

  <label>Contact Phone Number</label>
  <input
    className="admin-input"
    type="tel"
    value={schoolInfo.phone}
    onChange={(e) => setSchoolInfo({
      ...schoolInfo,
      phone: e.target.value
    })}
    placeholder="Enter contact number"
  />

  <label>Contact Email</label>
  <input
    className="admin-input"
    type="email"
    value={schoolInfo.email}
    onChange={(e) => setSchoolInfo({
      ...schoolInfo,
      email: e.target.value
    })}
    placeholder="Enter school email"
  />

  <label>School Opening Time</label>
  <input
    className="admin-input"
    type="time"
    value={schoolInfo.openingTime}
    onChange={(e) => setSchoolInfo({
      ...schoolInfo,
      openingTime: e.target.value
    })}
  />

  <label>School Closing Time</label>
  <input
    className="admin-input"
    type="time"
    value={schoolInfo.closingTime}
    onChange={(e) => setSchoolInfo({
      ...schoolInfo,
      closingTime: e.target.value
    })}
  />

  <label>Academic Year</label>
  <input
    className="admin-input"
    value={schoolInfo.academicYear}
    onChange={(e) => setSchoolInfo({
      ...schoolInfo,
      academicYear: e.target.value
    })}
    placeholder="Example: 2026–2027"
  />

  <label>Holiday Calendar</label>
  <textarea
    className="admin-input admin-textarea"
    rows="5"
    value={schoolInfo.holidayCalendar}
    onChange={(e) => setSchoolInfo({
      ...schoolInfo,
      holidayCalendar: e.target.value
    })}
    placeholder="Enter holiday dates and details"
  />

  <label>Principal's Message</label>
  <textarea
    className="admin-input admin-textarea"
    rows="5"
    value={schoolInfo.principalMessage}
    onChange={(e) => setSchoolInfo({
      ...schoolInfo,
      principalMessage: e.target.value
    })}
    placeholder="Enter the principal's official message"
  />

  <button
    className="publish-button"
    type="submit"
    disabled={schoolInfoSaving}
  >
    {schoolInfoSaving ? "Saving..." : "Save School Information →"}
  </button>

  {schoolInfoMessage && (
    <p className={
      schoolInfoMessage.includes("successfully")
        ? "success-message"
        : "notice-error"
    }>
      {schoolInfoMessage}
    </p>
  )}
</form>
      </>
    )}
  </section>
)}
{page === "diary" && (
  <section className="admin-page">
    <div className="hero">
      <div className="eyebrow"><span></span> DAILY SCHOOL INFORMATION</div>
      <h1>School Diary</h1>
      <p>View your child's daily classroom activities, homework and teacher's notes.</p>
    </div>

    <div className="admin-form">
      <label>Select Your Child's Class</label>

      <select
        className="admin-input"
        value={selectedClass}
        onChange={(e) => setSelectedClass(e.target.value)}
      >
        {schoolClasses.map((item) => (
          <option key={item} value={item}>{item}</option>
        ))}
      </select>
    </div>

    <div className="published-list">
      <h2>{selectedClass} – Diary Entries</h2>

      {diaryLoading ? (
        <p>Loading diary entries...</p>
      ) : diaryEntries.filter(
        (entry) => entry.schoolClass === selectedClass
      ).length === 0 ? (
        <p>No diary entries available for this class yet.</p>
      ) : (
        [...diaryEntries]
          .filter((entry) => entry.schoolClass === selectedClass)
          .sort((a, b) => b.date.localeCompare(a.date))
          .map((entry) => (
            <div className="published-item" key={entry.id}>
              <div className="published-icon">▧</div>

              <div className="published-content">
                <span>
                  {entry.schoolClass} · {
                    new Date(entry.date + "T00:00:00").toLocaleDateString("en-IN")
                  }
                </span>

                <h3>Today's Activities</h3>
                <p>{entry.activities}</p>

                <h3>Homework</h3>
                <p>{entry.homework || "No homework assigned."}</p>

                <h3>Teacher's Note</h3>
                <p>{entry.teacherNote || "No additional note."}</p>
              </div>

              {adminToken && (
                <button
                  className="clear-button"
                  onClick={() => deleteDiary(entry.id)}
                >
                  {t.delete}
                </button>
              )}
            </div>
          ))
      )}
    </div>
  </section>
)}
{page === "schoolInfo" && (
  <section className="admin-page">
    <div className="hero">
      <div className="eyebrow">
        <span></span> SCHOOL INFORMATION
      </div>
      <h1>Know Your School</h1>
      <p>
        Important school information for parents, all in one place.
      </p>
    </div>

    {schoolInfoLoading ? (
      <div className="school-info-notice">
        Loading school information...
      </div>
    ) : (
      <>
        {!Object.values(schoolInfo).some(
          (value) => value && value.trim()
        ) && (
          <div className="school-info-notice">
            <span>ⓘ</span>
            Official school details are not available yet.
            Information will be updated after confirmation from the school.
          </div>
        )}

        <div className="school-info-grid">
          <div className="school-info-card">
            <div className="school-info-icon">▣</div>
            <h2>School Profile</h2>
            <p>School Name</p>
            <strong>{schoolInfo.schoolName || "Not provided yet"}</strong>
            <p>School Address</p>
            <strong>{schoolInfo.address || "Not provided yet"}</strong>
          </div>

          <div className="school-info-card">
            <div className="school-info-icon">☎</div>
            <h2>Contact Information</h2>
            <p>Phone Number</p>
            <strong>{schoolInfo.phone || "Not provided yet"}</strong>
            <p>Email Address</p>
            <strong>{schoolInfo.email || "Not provided yet"}</strong>
          </div>

          <div className="school-info-card">
            <div className="school-info-icon">◷</div>
            <h2>School Timings</h2>
            <p>Opening Time</p>
            <strong>
              {schoolInfo.openingTime || "Not provided yet"}
            </strong>
            <p>Closing Time</p>
            <strong>
              {schoolInfo.closingTime || "Not provided yet"}
            </strong>
          </div>

          <div className="school-info-card">
            <div className="school-info-icon">▦</div>
            <h2>Holidays & Academic Calendar</h2>
            <p>Academic Year</p>
            <strong>
              {schoolInfo.academicYear || "Not provided yet"}
            </strong>
            <p>Holiday Calendar</p>
            <strong>
              {schoolInfo.holidayCalendar || "Not published yet"}
            </strong>
          </div>

          <div className="school-info-card">
            <div className="school-info-icon">✉</div>
            <h2>Principal's Message</h2>
            <p>
              {schoolInfo.principalMessage ||
                "The principal's official message will appear here once provided."}
            </p>
          </div>
        </div>
      </>
    )}
  </section>
)}

        {(page === "updates" || page === "library") && (
          <section className="admin-page">
            <div className="hero">
              <div className="eyebrow"><span></span> SCHOOL INFORMATION</div>
              <h1>{page === "updates" ? t.updates : t.library}</h1>
              <p>{t.official}</p>
            </div>
            <div className="published-list">
              <h2>{t.published}</h2>
              {updates.length === 0 ? <p>{t.noUpdates}</p> : [...updates].reverse().map((item) => (
                <div className="published-item" key={item.id}>
                  <div className="published-icon">▤</div>
                  <div className="published-content">
                    <span>{item.category} · {item.date}</span>
                    <h3>{item.title}</h3>
                    <p>{item.details}</p>
                  </div>
                  
{adminToken && (
  <button
    className="clear-button"
    onClick={() => deleteUpdate(item.id)}
  >
    {t.delete}
  </button>
)}

                </div>
              ))}
            </div>
          </section>
        )}

        <footer>{t.footer}<span>SchoolSakhi · Prototype</span></footer>
      </main>
    </div>
  );
}

export default App;
