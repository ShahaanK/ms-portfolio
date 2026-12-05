import { useEffect } from 'react';
import { useScrollReveal } from '../utils/useScrollReveal';
import TalkCard from '../components/TalkCard';
import './Speaking.css';

/* ─────────────────────────────────────────
   TALKS DATA
   Add new talks here. Most recent first.
   Once you upload a YouTube video, replace
   videoId: null  →  videoId: "YOUR_VIDEO_ID"
   ───────────────────────────────────────── */

const TALKS = [
  {
    title: 'Miirror at Hult Prize Nationals 2026 Pitch',
    event: 'Hult International Business School, Cambridge, MA',
    date: 'Spring 2026',
    description:
      'Co-presented with founder/CEO Haley Greene at Hult Prize Nationals, pitching the first evidence-based digital ecosystem for eating disorder recovery. Made the top 8 out of 30 teams. Miirror brings clinical-grade recovery tools (CBT, DBT, ACT, mindfulness) into a daily-use mobile platform with a clinician dashboard for between-session continuity of care.',
    tags: ['Pitch', 'Social Entrepreneurship', 'Mental Health Tech', 'Hult Prize'],
    videoId: '0OSgDK5OUCc',
    slidesUrl: null,
  },
  {
    title: 'Decode Your AI Habits: Are You Thinking or Prompting?',
    event: 'Syracuse Career Conference 2026',
    date: 'Spring 2026',
    description:
      'A live demo showing how AI and data science techniques jointly reveal patterns in your interactions with AI. Are you delegating critical thinking or using AI to enhance it? Walked through a Claude workflow to analyze real chat data, with group reflections on the habits of participants.',
    tags: ['AI Literacy', 'Human-Centered AI', 'Demo'],
    videoId: "J9W2EeQlxoE", 
    slidesUrl: null,
  },
  {
    title: 'Anthropic & Claude: LLMs, Model Issues & How Constitutional AI Fixes Them',
    event: 'Syracuse University · In-Class Presentation',
    date: 'Spring 2026',
    description:
      'An in-class presentation covering Anthropic\'s approach to AI safety, Constitutional AI, and how Claude differs from other large language models. Included a live walkthrough of Claude\'s capabilities for research and professional workflows.',
    tags: ['AI Safety', 'LLMs', 'Presentation'],
    videoId: "fWpEhvvo4w4", // Replace with YouTube video ID once uploaded
    slidesUrl: "https://docs.google.com/presentation/d/1_GZgkLgJfftHU9ZEidfMNJlx5oeqVCSskjIRltSsnto/edit?usp=sharing",
  },
];

export default function Speaking() {
  useScrollReveal();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="speaking-page">
      {/* ── Header ── */}
      <section className="speaking-header">
        <div className="speaking-header-glow" />
        <div className="speaking-header-content">
          <div className="section-label reveal">Speaking</div>
          <h1 className="section-title speaking-title reveal">
            Talks & Presentations
          </h1>
          <p className="section-desc reveal">
            Conference demos, classroom presentations, and workshop sessions on
            AI literacy, responsible AI, and human-centered technology.
          </p>
        </div>
      </section>

      {/* ── Talks list ── */}
      <section className="speaking-content">
        <div className="speaking-list">
          {TALKS.map((talk, i) => (
            <TalkCard key={i} {...talk} />
          ))}
        </div>
      </section>
    </main>
  );
}
