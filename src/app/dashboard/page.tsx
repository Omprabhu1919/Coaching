"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { videos, getVideoByLessonId, type Video } from "@/data/videos";
import VideoPlayer from "@/components/VideoPlayer";
import QuizModal from "@/components/QuizModal";

const initialLessons = [
  { id: 1, title: "Lesson 1: Intro to Personal Branding", completed: true },
  {
    id: 2,
    title: "Lesson 2: Defining Your Unique Value Proposition",
    completed: true,
  },
  { id: 3, title: "Lesson 3: Crafting Your Signature Story", completed: false },
  { id: 4, title: "Lesson 4: Building Your Content Pillars", completed: false },
  { id: 5, title: "Lesson 5: LinkedIn Profile Optimization", completed: false },
  { id: 6, title: "Lesson 6: Content Strategy & Planning", completed: false },
  {
    id: 7,
    title: "Lesson 7: Visibility & Networking Tactics",
    completed: false,
  },
  { id: 8, title: "Lesson 8: Measuring Your Brand Impact", completed: false },
];

// Force dynamic rendering (note: for client components, this may not apply)
export const dynamic = 'force-dynamic';

export default function Dashboard() {
  const router = useRouter();
  const { user, loading: authLoading, signOut } = useAuth();
  const [lessons, setLessons] = useState(initialLessons);
  const [selectedLesson, setSelectedLesson] = useState(lessons[2]);
  const [selectedVideo, setSelectedVideo] = useState<Video | undefined>(
    getVideoByLessonId(lessons[2].id)
  );
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isQuizOpen, setIsQuizOpen] = useState(false);

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login");
    }
  }, [user, authLoading, router]);

  // Update video when lesson changes
  useEffect(() => {
    const video = getVideoByLessonId(selectedLesson.id);
    setSelectedVideo(video);
  }, [selectedLesson.id]);

  // Handle quiz completion
  const handleQuizComplete = () => {
    // Update lesson as completed
    setLessons((prevLessons) =>
      prevLessons.map((lesson) =>
        lesson.id === selectedLesson.id
          ? { ...lesson, completed: true }
          : lesson
      )
    );
    // Update selected lesson
    setSelectedLesson((prev) => ({ ...prev, completed: true }));
  };

  // Show loading state while checking authentication
  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
        <div className="text-center">
          <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-slate-700 border-t-rose-500" />
          <p className="text-sm text-slate-400">Loading...</p>
        </div>
      </div>
    );
  }

  // Don't render if not authenticated (will redirect)
  if (!user) {
    return null;
  }

  return (
    <div className="flex min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-50">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 border-r border-white/10 bg-slate-950/95 backdrop-blur transition-transform md:relative md:z-auto md:bg-slate-950/60 md:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="sticky top-0 flex h-screen flex-col">
          {/* Sidebar header */}
          <div className="border-b border-white/10 p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-tr from-rose-500 to-orange-400 text-xs font-semibold tracking-tight">
                  PB
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-semibold tracking-tight">
                    Course Dashboard
                  </span>
                  <span className="text-[10px] text-slate-400">
                    Personal Branding
                  </span>
                </div>
              </div>
              <button
                onClick={() => setSidebarOpen(false)}
                className="md:hidden"
                aria-label="Close sidebar"
              >
                <svg
                  className="h-5 w-5 text-slate-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Lessons list */}
          <nav className="flex-1 overflow-y-auto p-4">
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-slate-400">
              Course Lessons
            </p>
            <ul className="space-y-1">
              {lessons.map((lesson) => {
                const video = getVideoByLessonId(lesson.id);
                return (
                  <li key={lesson.id}>
                    <button
                      onClick={() => {
                        setSelectedLesson(lesson);
                        setSidebarOpen(false);
                      }}
                      className={`w-full rounded-lg px-3 py-2.5 text-left text-xs transition ${
                        selectedLesson.id === lesson.id
                          ? "bg-gradient-to-r from-rose-500/20 to-orange-500/10 border border-rose-500/40 text-slate-50"
                          : "text-slate-300 hover:bg-slate-900/60 hover:text-slate-50"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {lesson.completed && (
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        )}
                        <span className="flex-1 font-medium">{lesson.title}</span>
                        {video && (
                          <svg
                            className="h-3 w-3 text-slate-500"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
                          </svg>
                        )}
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Sidebar footer */}
          <div className="border-t border-white/10 p-4 space-y-3">
            <div className="rounded-lg border border-white/10 bg-slate-900/60 p-3 text-xs">
              <p className="font-semibold text-slate-50">Progress</p>
              <div className="mt-2 flex items-center gap-2">
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-400 to-teal-300"
                    style={{ width: "25%" }}
                  />
                </div>
                <span className="text-[10px] font-medium text-slate-400">
                  2/8
                </span>
              </div>
            </div>
            <button
              onClick={signOut}
              className="w-full rounded-lg border border-white/10 bg-slate-900/60 px-3 py-2 text-xs font-medium text-slate-300 transition hover:bg-slate-800 hover:text-slate-50"
            >
              Sign Out
            </button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1">
        {/* Top navigation */}
        <header className="border-b border-white/10 bg-slate-950/60 backdrop-blur">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-tr from-rose-500 to-orange-400 text-xs font-semibold tracking-tight">
                PB
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-semibold tracking-tight">
                  Personal Brand Studio
                </span>
                <span className="text-xs text-slate-400">
                  Coaching with Om Prabhu
                </span>
              </div>
            </div>

            <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
              <a href="/" className="transition hover:text-white">
                Home
              </a>
              <a href="/dashboard" className="font-medium text-white">
                Dashboard
              </a>
              <button
                onClick={signOut}
                className="transition hover:text-white"
              >
                Sign Out
              </button>
            </nav>

            {/* Mobile menu button */}
            <button
              onClick={() => setSidebarOpen(true)}
              className="md:hidden"
              aria-label="Open sidebar"
            >
              <svg
                className="h-6 w-6 text-slate-300"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </header>

        {/* Course content */}
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="mb-6 text-xs text-slate-400">
            <a href="/" className="transition hover:text-slate-300">
              Home
            </a>
            <span className="mx-2">/</span>
            <span className="text-slate-300">Dashboard</span>
            <span className="mx-2">/</span>
            <span className="text-slate-50">{selectedLesson.title}</span>
          </nav>

          {/* Lesson header */}
          <div className="mb-6">
            <div className="mb-2 flex items-center gap-2">
              {selectedLesson.completed && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                  <span className="h-1 w-1 rounded-full bg-emerald-400" />
                  Completed
                </span>
              )}
              <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-slate-400">
                Current Lesson
              </span>
            </div>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
              {selectedLesson.title}
            </h1>
          </div>

          {/* Video player */}
          {selectedVideo ? (
            <div className="mb-6">
              <VideoPlayer
                videoUrl={selectedVideo.videoUrl}
                title={selectedVideo.title}
              />
            </div>
          ) : (
            <div className="mb-6 overflow-hidden rounded-2xl border border-white/10 bg-slate-900/70 shadow-[0_24px_80px_rgba(15,23,42,0.9)]">
              <div className="relative aspect-video bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border-2 border-white/20 bg-white/5">
                      <svg
                        className="ml-1 h-8 w-8 text-white/60"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                      </svg>
                    </div>
                    <p className="text-sm font-medium text-slate-300">
                      Video not available
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      This lesson doesn&apos;t have a video yet
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Take Quiz button */}
          <div className="mb-6 flex items-center justify-center">
            <button
              onClick={() => setIsQuizOpen(true)}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3 text-sm font-semibold tracking-tight text-slate-950 shadow-lg shadow-rose-500/20 transition hover:-translate-y-0.5 hover:bg-slate-100"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              Take Quiz
            </button>
          </div>

          {/* Video list section */}
          <div className="mb-6 rounded-2xl border border-white/10 bg-slate-950/60 p-6">
            <h2 className="mb-4 text-sm font-semibold text-slate-50">
              All Course Videos
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {videos.map((video) => {
                const lesson = lessons.find((l) => l.id === video.lessonId);
                const isSelected = selectedVideo?.id === video.id;
                return (
                  <button
                    key={video.id}
                    onClick={() => {
                      setSelectedVideo(video);
                      if (lesson) setSelectedLesson(lesson);
                    }}
                    className={`group rounded-lg border p-3 text-left transition ${
                      isSelected
                        ? "border-rose-500/40 bg-rose-500/10"
                        : "border-white/10 bg-slate-900/60 hover:border-white/20 hover:bg-slate-900/80"
                    }`}
                  >
                    <div className="mb-2 flex items-start justify-between gap-2">
                      <h3 className="text-xs font-semibold text-slate-50 line-clamp-2">
                        {video.title}
                      </h3>
                      <svg
                        className={`h-4 w-4 flex-shrink-0 text-slate-500 transition ${
                          isSelected ? "text-rose-400" : "group-hover:text-slate-300"
                        }`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
                      </svg>
                    </div>
                    <p className="mb-2 text-[10px] text-slate-400 line-clamp-2">
                      {video.description}
                    </p>
                    <div className="flex items-center gap-2 text-[10px] text-slate-500">
                      <span>{video.duration}</span>
                      {lesson && (
                        <>
                          <span>•</span>
                          <span>{lesson.title}</span>
                        </>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>


          {/* Lesson description */}
          {selectedVideo && (
            <div className="mt-6 rounded-2xl border border-white/10 bg-slate-950/60 p-6">
              <h2 className="mb-3 text-sm font-semibold text-slate-50">
                About this lesson
              </h2>
              <p className="text-xs leading-relaxed text-slate-300">
                {selectedVideo.description}
              </p>
            </div>
          )}
        </div>
      </main>

      {/* Quiz Modal */}
      {user && (
        <QuizModal
          lessonId={selectedLesson.id}
          userId={user.id}
          isOpen={isQuizOpen}
          onClose={() => setIsQuizOpen(false)}
          onComplete={handleQuizComplete}
        />
      )}
    </div>
  );
}
