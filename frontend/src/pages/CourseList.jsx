import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { PlayCircle, ArrowLeft, BookOpen, FileText, ChevronRight, Grid } from 'lucide-react';
import api from '../services/api';

const CourseList = () => {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [chapters, setChapters] = useState([]);
  const [allCourses, setAllCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourseData = async () => {
      try {
        if (id) {
          const [courseRes, chaptersRes] = await Promise.all([
            api.get(`/courses/${id}`),
            api.get(`/courses/${id}/chapters`),
          ]);
          setCourse(courseRes.data);
          setChapters(chaptersRes.data);
        } else {
          const res = await api.get('/courses');
          setAllCourses(res.data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchCourseData();
  }, [id]);

  const disabilityColor = {
    'Blind': 'from-blue-500 to-indigo-600',
    'Deaf & Dumb': 'from-purple-500 to-pink-600',
    'Physical Disability': 'from-emerald-500 to-teal-600',
    'General': 'from-orange-500 to-amber-600',
  };

  if (loading) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4" aria-live="polite">
      <div className="w-14 h-14 border-4 rounded-full animate-spin" style={{ borderColor: 'var(--border)', borderTopColor: 'var(--primary)' }} />
      <p className="font-bold" style={{ color: 'var(--text)' }}>Loading content…</p>
    </div>
  );

  /* ── All Courses View ───────────────────────────── */
  if (!id) return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex items-center gap-3 mb-2">
        <Grid size={28} style={{ color: 'var(--primary)' }} />
        <h1 className="text-3xl font-black" style={{ color: 'var(--text)' }}>All Learning Modules</h1>
      </div>
      <p className="mb-10" style={{ color: 'var(--text-muted)' }}>Explore all available courses across every disability category.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 stagger">
        {allCourses.map((c, i) => (
          <Link to={`/courses/${c._id}`} key={c._id} className="card block group p-7 animate-fade-up" style={{ animationDelay: `${i * 70}ms` }}>
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${disabilityColor[c.disabilityType] || 'from-gray-500 to-gray-600'} flex items-center justify-center mb-4 shadow-md group-hover:scale-110 transition-transform`}>
              <BookOpen size={20} color="white" />
            </div>
            <h3 className="text-lg font-bold mb-2 group-hover:text-blue-600 transition" style={{ color: 'var(--text)' }}>{c.title}</h3>
            <p className="text-sm mb-4" style={{ color: 'var(--text-muted)' }}>{c.description}</p>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold px-2 py-1 rounded-full" style={{ background: 'rgba(37,99,235,0.1)', color: 'var(--primary)' }}>
                {c.disabilityType}
              </span>
              <ChevronRight size={18} style={{ color: 'var(--text-muted)' }} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );

  /* ── Single Course with Chapters ────────────────── */
  const gradient = disabilityColor[course?.disabilityType] || 'from-blue-500 to-indigo-600';

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <Link
        to="/dashboard"
        className="inline-flex items-center gap-2 text-sm font-semibold mb-8 hover:opacity-80 transition rounded-lg p-1 focus:outline-none focus:ring-2"
        style={{ color: 'var(--primary)' }}
        aria-label="Back to Dashboard"
      >
        <ArrowLeft size={18} /> Back to Dashboard
      </Link>

      {/* Course Hero */}
      <div className={`bg-gradient-to-br ${gradient} rounded-3xl p-8 sm:p-12 mb-10 shadow-xl relative overflow-hidden`}>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full translate-x-1/3 -translate-y-1/3" />
        <div className="relative">
          <span className="inline-block text-xs font-bold px-3 py-1 rounded-full bg-white/20 text-white mb-4">
            {course?.disabilityType}
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-white mb-4">{course?.title}</h1>
          <p className="text-white/80 text-lg max-w-xl">{course?.description}</p>
          <div className="mt-6 flex items-center gap-3">
            <div className="bg-white/20 text-white text-sm font-semibold px-4 py-2 rounded-full flex items-center gap-2">
              <FileText size={14} /> {chapters.length} Chapter{chapters.length !== 1 ? 's' : ''}
            </div>
          </div>
        </div>
      </div>

      {/* Chapters */}
      <h2 className="text-2xl font-black mb-6 flex items-center gap-2" style={{ color: 'var(--text)' }}>
        <FileText size={22} style={{ color: 'var(--primary)' }} /> Course Chapters
      </h2>

      {chapters.length === 0 ? (
        <div className="card p-10 text-center" role="alert">
          <p style={{ color: 'var(--text-muted)' }}>No chapters available yet. Please check back soon!</p>
        </div>
      ) : (
        <div className="space-y-4 stagger">
          {chapters.map((chapter, index) => (
            <Link
              to={`/courses/${id}/chapter/${chapter._id}`}
              key={chapter._id}
              className="card flex items-center gap-5 p-6 group animate-fade-up"
              style={{ animationDelay: `${index * 60}ms` }}
              aria-label={`Open ${chapter.title}`}
            >
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center text-2xl font-black text-white shadow-md flex-shrink-0 group-hover:scale-110 transition-transform`}>
                {index + 1}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-bold group-hover:text-blue-600 transition truncate" style={{ color: 'var(--text)' }}>{chapter.title}</h3>
                <p className="text-sm mt-1 truncate" style={{ color: 'var(--text-muted)' }}>
                  {chapter.audioUrl ? '🔊 Audio available' : ''} {chapter.videoUrl ? '📹 Video available' : ''}
                  {!chapter.audioUrl && !chapter.videoUrl ? '📖 Text lesson' : ''}
                </p>
              </div>
              <PlayCircle size={28} style={{ color: 'var(--text-muted)' }} className="flex-shrink-0 group-hover:text-blue-600 group-hover:scale-110 transition-all" />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default CourseList;
