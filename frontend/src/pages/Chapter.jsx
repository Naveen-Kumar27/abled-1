import React, { useEffect, useState, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Volume2, VolumeX, ChevronLeft, ChevronRight, Mic, Video, Headphones, BookOpen } from 'lucide-react';
import api from '../services/api';

const Chapter = () => {
  const { courseId, chapterId } = useParams();
  const [chapter, setChapter] = useState(null);
  const [chapters, setChapters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isReading, setIsReading] = useState(false);
  const [readProgress, setReadProgress] = useState(0);
  const utteranceRef = useRef(null);
  const user = (() => { try { return JSON.parse(localStorage.getItem('user')); } catch { return null; } })();

  useEffect(() => {
    const fetchChapterAndSiblings = async () => {
      try {
        const chaptersRes = await api.get(`/courses/${courseId}/chapters`);
        setChapters(chaptersRes.data);
        const current = chaptersRes.data.find(c => c._id === chapterId);
        setChapter(current);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchChapterAndSiblings();
  }, [courseId, chapterId]);

  // Stop speech on unmount
  useEffect(() => {
    return () => { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); };
  }, []);

  // Auto-read for blind users
  useEffect(() => {
    if (chapter && user?.disabilityType === 'Blind') {
      setTimeout(() => startReading(), 800);
    }
  }, [chapter]);

  const startReading = () => {
    if (!('speechSynthesis' in window)) { alert('Text-to-speech is not supported in this browser.'); return; }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(chapter.content);
    utterance.rate = 0.85;
    utterance.pitch = 1.05;
    utterance.lang = 'en-US';
    utteranceRef.current = utterance;

    // Simulate progress (no native char boundary support in all browsers)
    let elapsed = 0;
    const estimatedDuration = chapter.content.length * 60;
    const interval = setInterval(() => {
      elapsed += 500;
      setReadProgress(Math.min((elapsed / estimatedDuration) * 100, 98));
    }, 500);

    utterance.onend = () => { setIsReading(false); setReadProgress(100); clearInterval(interval); };
    utterance.onerror = () => { setIsReading(false); setReadProgress(0); clearInterval(interval); };
    window.speechSynthesis.speak(utterance);
    setIsReading(true);
    setReadProgress(1);
  };

  const handleReadLesson = () => {
    if (isReading) {
      window.speechSynthesis.cancel();
      setIsReading(false);
      setReadProgress(0);
    } else {
      startReading();
    }
  };

  if (loading || !chapter) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4" aria-live="polite">
      <div className="w-14 h-14 border-4 rounded-full animate-spin" style={{ borderColor: 'var(--border)', borderTopColor: 'var(--primary)' }} />
      <p className="font-bold" style={{ color: 'var(--text)' }}>Loading chapter…</p>
    </div>
  );

  const currentIndex = chapters.findIndex(c => c._id === chapterId);
  const prevChapter = currentIndex > 0 ? chapters[currentIndex - 1] : null;
  const nextChapter = currentIndex < chapters.length - 1 ? chapters[currentIndex + 1] : null;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      {/* Breadcrumb */}
      <Link
        to={`/courses/${courseId}`}
        className="inline-flex items-center gap-2 text-sm font-semibold mb-8 hover:opacity-80 transition rounded-lg p-1"
        style={{ color: 'var(--primary)' }}
        aria-label="Back to chapters list"
      >
        <ArrowLeft size={18} /> Back to Chapters
      </Link>

      {/* Chapter progress bar */}
      <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2" aria-label="Chapter navigation">
        {chapters.map((ch, i) => (
          <Link
            key={ch._id}
            to={`/courses/${courseId}/chapter/${ch._id}`}
            className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition shadow-sm ${ch._id === chapterId ? 'text-white scale-125' : 'hover:opacity-80'}`}
            style={ch._id === chapterId ? { background: 'var(--primary)' } : { background: 'var(--border)', color: 'var(--text-muted)' }}
            aria-label={`Chapter ${i + 1}: ${ch.title}`}
            aria-current={ch._id === chapterId ? 'page' : undefined}
          >
            {i + 1}
          </Link>
        ))}
      </div>

      {/* Main Chapter Card */}
      <article className="card overflow-hidden shadow-2xl mb-8" aria-labelledby="chapter-title">
        {/* Header */}
        <div className="hero-gradient p-8 sm:p-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full translate-x-1/2 -translate-y-1/2" />
          <div className="relative">
            <p className="text-blue-200 text-sm font-semibold mb-2">
              Chapter {currentIndex + 1} of {chapters.length}
            </p>
            <h1 id="chapter-title" className="text-3xl sm:text-4xl font-black text-white mb-6">{chapter.title}</h1>

            {/* TTS Button */}
            <button
              id="read-lesson-btn"
              onClick={handleReadLesson}
              className={`flex items-center gap-3 px-6 py-3 rounded-full font-bold text-base shadow-md transition-all duration-300 ${isReading ? 'bg-red-500 hover:bg-red-600 text-white' : 'bg-white hover:bg-gray-100 text-blue-900'}`}
              aria-pressed={isReading}
              aria-label={isReading ? 'Stop reading lesson aloud' : 'Read lesson aloud with text-to-speech'}
            >
              {isReading ? <VolumeX size={20} /> : <Volume2 size={20} />}
              {isReading ? 'Stop Reading' : '🔊 Read Lesson Aloud'}
            </button>

            {/* Progress bar when reading */}
            {isReading && (
              <div className="mt-4 bg-white/20 rounded-full h-2 w-full max-w-xs">
                <div
                  className="bg-white h-2 rounded-full transition-all duration-500"
                  style={{ width: `${readProgress}%` }}
                  role="progressbar"
                  aria-valuenow={Math.round(readProgress)}
                  aria-valuemin={0}
                  aria-valuemax={100}
                />
              </div>
            )}
          </div>
        </div>

        {/* Content */}
        <div
          className="p-8 sm:p-10 text-lg leading-relaxed whitespace-pre-wrap"
          style={{ color: 'var(--text)', fontFamily: "'Inter', sans-serif" }}
        >
          {chapter.content}
        </div>

        {/* Media Resources */}
        {(chapter.videoUrl || chapter.audioUrl) && (
          <div className="px-8 sm:px-10 pb-10 border-t" style={{ borderColor: 'var(--border)' }}>
            <h2 className="text-xl font-bold mt-8 mb-5 flex items-center gap-2" style={{ color: 'var(--text)' }}>
              Media Resources
            </h2>
            {chapter.videoUrl && (
              <div className="mb-6">
                <p className="flex items-center gap-2 font-semibold mb-3 text-sm" style={{ color: 'var(--text-muted)' }}>
                  <Video size={16} /> Video Tutorial
                </p>
                <div className="rounded-2xl overflow-hidden shadow-lg">
                  <iframe
                    src={chapter.videoUrl}
                    className="w-full h-64 sm:h-80"
                    title={`${chapter.title} Video`}
                    allowFullScreen
                    aria-label={`Video tutorial for ${chapter.title}`}
                  />
                </div>
              </div>
            )}
            {chapter.audioUrl && (
              <div>
                <p className="flex items-center gap-2 font-semibold mb-3 text-sm" style={{ color: 'var(--text-muted)' }}>
                  <Headphones size={16} /> Audio Track
                </p>
                <audio
                  controls
                  src={chapter.audioUrl}
                  className="w-full rounded-xl"
                  aria-label={`Audio version of ${chapter.title}`}
                  style={{ accentColor: 'var(--primary)' }}
                />
              </div>
            )}
          </div>
        )}
      </article>

      {/* Previous / Next Navigation */}
      <nav className="flex gap-4" aria-label="Chapter navigation">
        {prevChapter ? (
          <Link
            to={`/courses/${courseId}/chapter/${prevChapter._id}`}
            id="prev-chapter-btn"
            className="flex-1 flex items-center gap-3 p-5 card hover:shadow-xl transition group"
            aria-label={`Previous chapter: ${prevChapter.title}`}
          >
            <ChevronLeft size={24} style={{ color: 'var(--primary)' }} className="flex-shrink-0 group-hover:-translate-x-1 transition-transform" />
            <div className="min-w-0">
              <p className="text-xs font-semibold mb-1" style={{ color: 'var(--text-muted)' }}>Previous</p>
              <p className="font-bold truncate text-sm" style={{ color: 'var(--text)' }}>{prevChapter.title}</p>
            </div>
          </Link>
        ) : <div className="flex-1" />}

        {nextChapter ? (
          <Link
            to={`/courses/${courseId}/chapter/${nextChapter._id}`}
            id="next-chapter-btn"
            className="flex-1 flex items-center justify-end gap-3 p-5 card hover:shadow-xl transition group text-right"
            aria-label={`Next chapter: ${nextChapter.title}`}
          >
            <div className="min-w-0">
              <p className="text-xs font-semibold mb-1" style={{ color: 'var(--text-muted)' }}>Next</p>
              <p className="font-bold truncate text-sm" style={{ color: 'var(--text)' }}>{nextChapter.title}</p>
            </div>
            <ChevronRight size={24} style={{ color: 'var(--primary)' }} className="flex-shrink-0 group-hover:translate-x-1 transition-transform" />
          </Link>
        ) : <div className="flex-1" />}
      </nav>

      {/* Voice Command Hints */}
      <div className="mt-6 text-center text-sm" style={{ color: 'var(--text-muted)' }}>
        <Mic size={14} className="inline mr-1" />
        Voice: <strong>"Read Lesson"</strong> · <strong>"Next Chapter"</strong> · <strong>"Previous Chapter"</strong>
      </div>
    </div>
  );
};

export default Chapter;
