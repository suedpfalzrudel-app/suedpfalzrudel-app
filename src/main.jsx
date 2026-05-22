import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { motion } from "framer-motion";
import { CalendarDays, PawPrint, BookOpen, Users, Trophy, MessageCircle, ChevronRight, ShieldCheck, Search, Dog, Phone, Mail, Globe } from "lucide-react";
import "./styles.css";

function App() {
  const [active, setActive] = useState("kurse");
  const courses = [
    { title: "Problemhundetraining", tag: "Spezialisierung", text: "Für Hunde, die im Alltag auffallen: Pöbeln, Unsicherheit, Stress, Kontrollverhalten oder Begegnungsthemen.", icon: ShieldCheck },
    { title: "Silent Balance", tag: "Körpersprache", text: "Hunde ruhig führen, lenken und orientieren – mit weniger Bla Bla und mehr klarer Kommunikation.", icon: Dog },
    { title: "Scent Detection", tag: "Community", text: "Nasenauslastung, Fokus und gemeinsame Erfolgserlebnisse – flexibel bei jedem Wetter.", icon: Search },
    { title: "BHV-Hundeführerschein", tag: "Stufe 1 & 3", text: "Vorbereitung und Abnahme mit alltagstauglichen Übungen und klarer Struktur.", icon: Trophy }
  ];
  const nav = [["kurse","Kurse",CalendarDays],["training","Training",PawPrint],["community","Community",Users],["wissen","Wissen",BookOpen]];
  return <div className="app"><div className="phoneFrame"><header className="header"><div className="topline"><div><p className="eyebrow">Hundeschule</p><h1>Südpfalzrudel</h1></div><div className="logoCircle"><PawPrint /></div></div><motion.div initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} className="hero"><p className="heroSmall">Für immer ein Team</p><h2>Gemeinsam.<br/>Wachsen.<br/><span>Verstehen.</span></h2><p className="heroText">Training für alle Hunde – besonders stark bei Herausforderungen im Alltag.</p><a className="mainButton" href="https://www.suedpfalzrudel.de" target="_blank">Kurs anfragen <ChevronRight size={18}/></a></motion.div></header><main className="content"><section className="grid">{courses.map((course,idx)=>{const Icon=course.icon; return <motion.article key={course.title} initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{delay:idx*.08}} className="card"><div className="cardTop"><div className="iconBox"><Icon size={22}/></div><span>{course.tag}</span></div><h3>{course.title}</h3><p>{course.text}</p></motion.article>})}</section><section className="panel"><h3>Nächste Termine</h3>{["Silent Balance","Spiel-/Kontaktgruppe","Teen Dogs Walk"].map(item=><div className="dateRow" key={item}><div><strong>{item}</strong><p>Noch Plätze frei</p></div><button>Buchen</button></div>)}</section><section className="community"><MessageCircle/><h3>Community-Bereich</h3><p>Trainingsaufgaben, Fragen, Videos, Fortschritte und Themen für kommende Einheiten an einem Ort.</p></section><section className="contact"><h3>Kontakt</h3><p><Phone size={16}/> 0151 - 54634090</p><p><Mail size={16}/> kontakt@suedpfalzrudel.de</p><p><Globe size={16}/> www.suedpfalzrudel.de</p></section></main><nav className="bottomNav">{nav.map(([id,label,Icon])=><button key={id} onClick={()=>setActive(id)} className={active===id?"active":""}><Icon size={22}/>{label}</button>)}</nav></div></div>
}
createRoot(document.getElementById("root")).render(<App />);
