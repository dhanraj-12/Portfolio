import React, { useEffect, useState } from 'react';
import { CONTAINER, Icons, Reveal, SectionHeader } from './Icons';

const API_BASE = 'https://competeapi.vercel.app/user';

async function fetchJsonWithTimeout(url, timeoutMs = 4500) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

async function fetchLeetCode(handle) {
  const json = await fetchJsonWithTimeout(`${API_BASE}/leetcode/${handle}/`);
  const d = json.data || json;
  const user = d.matchedUser || {};
  const contest = d.userContestRanking || {};
  const acStats = user.submitStats?.acSubmissionNum || [];
  const totalSolved = acStats.find((s) => s.difficulty === 'All')?.count || 0;
  const topPct = contest.topPercentage ? `Top ${Number(contest.topPercentage).toFixed(1)}%` : null;
  return {
    rating: Math.round(contest.rating || 0),
    maxRating: Math.round(contest.rating || 0),
    problemsSolved: totalSolved,
    contests: contest.attendedContestsCount || 0,
    rank: topPct,
  };
}

async function fetchCodeforces(handle) {
  try {
    const json = await fetchJsonWithTimeout(`${API_BASE}/codeforces/${handle}/`);
    const userInfo = json[0] || {};
    const ratingsData = json[1]?.ratings || [];
    if (userInfo.rating || userInfo.maxRating) {
      return {
        rating: userInfo.rating || 0,
        maxRating: userInfo.maxRating || 0,
        contests: ratingsData.length || null,
        rank: userInfo.rank,
      };
    }
  } catch {
    // Fall back to direct official Codeforces API below.
  }

  const [infoJson, ratingJson] = await Promise.all([
    fetchJsonWithTimeout(`https://codeforces.com/api/user.info?handles=${handle}`),
    fetchJsonWithTimeout(`https://codeforces.com/api/user.rating?handle=${handle}`),
  ]);
  const info = infoJson.result?.[0] || {};
  const ratings = ratingJson.result || [];
  return {
    rating: info.rating || 0,
    maxRating: info.maxRating || 0,
    contests: ratings.length || null,
    rank: info.rank,
  };
}

async function fetchCodeChef(handle) {
  const json = await fetchJsonWithTimeout(`${API_BASE}/codechef/${handle}/`);
  const globalRankRaw = (json.global_rank || '').toString().replace(/\s+/g, '').trim();
  return {
    rating: json.rating_number || 0,
    maxRating: json.max_rank || json.rating_number || 0,
    rank: json.rating || '',
    globalRank: globalRankRaw && globalRankRaw !== 'Inactive' ? globalRankRaw : null,
  };
}

function CardSkeleton() {
  return (
    <div className="rounded-2xl p-6 border border-[#DDD4C3] bg-white animate-pulse">
      <div className="flex items-center justify-between mb-4">
        <div className="h-5 w-28 bg-[#EAE2D3] rounded" />
        <div className="h-4 w-12 bg-[#EAE2D3] rounded-full" />
      </div>
      <div className="h-4 w-24 bg-[#EAE2D3] rounded mb-6" />
      <div className="grid grid-cols-2 gap-4">
        <div className="h-12 bg-[#F2ECE0] rounded-lg" />
        <div className="h-12 bg-[#F2ECE0] rounded-lg" />
        <div className="h-10 bg-[#F2ECE0] rounded-lg" />
        <div className="h-10 bg-[#F2ECE0] rounded-lg" />
      </div>
    </div>
  );
}

/**
 * Competitive programming platform cards unified with the main sage/charcoal palette.
 */
export function CompetitiveSection({ competitive, achievements }) {
  const [liveData, setLiveData] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!competitive || competitive.length === 0) return;

    let cancelled = false;
    const fetchAll = async () => {
      const results = {};
      await Promise.allSettled(
        competitive.map(async (p) => {
          try {
            let stats = null;
            if (p.platform === 'LeetCode') stats = await fetchLeetCode(p.handle);
            else if (p.platform === 'Codeforces') stats = await fetchCodeforces(p.handle);
            else if (p.platform === 'CodeChef') stats = await fetchCodeChef(p.handle);

            if (stats && (stats.rating || stats.problemsSolved)) {
              results[p.platform] = { ...stats, isLive: true };
            }
          } catch {
            // Silently fall back to verified config baseline so cards always render cleanly.
          }
        })
      );

      if (!cancelled) {
        setLiveData(results);
        setLoading(false);
      }
    };

    fetchAll();
    return () => {
      cancelled = true;
    };
  }, [competitive]);

  if (!competitive || competitive.length === 0) return null;

  return (
    <section id="competitive" className="py-16 sm:py-20 lg:py-24 bg-[#F7F3EA] border-t border-[#E4DCCB]">
      <div className={CONTAINER}>
        <Reveal>
          <SectionHeader
            eyebrow="Problem Solving & Recognition"
            title="Competitive Programming & Achievements"
            description="Algorithms, data structures, timed contest rankings, and finalist results across engineering competitions."
          />
        </Reveal>

        {achievements && achievements.length > 0 && (
          <Reveal delay={60}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {achievements.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl p-5 bg-white border border-[#DDD4C3] shadow-sm"
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6C665C] font-semibold mb-1">
                    {item.label}
                  </p>
                  <p className="font-serif text-xl sm:text-[1.35rem] font-bold text-[#3F5936] leading-snug mb-1">
                    {item.value}
                  </p>
                  <p className="text-[13.5px] text-[#4A4741] leading-snug">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        )}

        <Reveal delay={80}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {loading
              ? competitive.map((p) => <CardSkeleton key={p.platform} />)
              : competitive.map((p) => {
                  const live = liveData[p.platform];
                  const stats = live || p.fallback || {};
                  const isLive = Boolean(live?.isLive);

                  return (
                    <a
                      key={p.platform}
                      href={p.profileUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="group rounded-2xl p-6 bg-white border border-[#DDD4C3] shadow-sm hover:border-[#3F5936]/70 hover:shadow-md transition-all duration-300 flex flex-col"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <div className="flex items-center gap-2.5">
                            <span
                              className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                              style={{ backgroundColor: p.color }}
                            />
                            <h3 className="font-serif text-xl font-bold text-[#161615] group-hover:text-[#3F5936] transition-colors">
                              {p.platform}
                            </h3>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[11px] font-medium px-2 py-0.5 rounded-full bg-[#F2ECE0] text-[#6C665C] border border-[#E2D9C8]">
                              {isLive ? 'Live' : 'Verified'}
                            </span>
                            <span className="text-[#6C665C] group-hover:text-[#161615] transition-colors">
                              {Icons.external}
                            </span>
                          </div>
                        </div>

                        <p className="font-mono text-[13.5px] text-[#6C665C] mb-6">
                          @{p.handle}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-x-4 gap-y-4 pt-4 border-t border-[#EAE2D3]">
                        <div>
                          <p className="font-mono text-[11px] uppercase tracking-wider text-[#6C665C] font-semibold mb-0.5">
                            Rating
                          </p>
                          <p className="font-serif text-2xl sm:text-[1.7rem] font-bold leading-tight text-[#3F5936]">
                            {stats.rating || '-'}
                          </p>
                        </div>

                        <div>
                          <p className="font-mono text-[11px] uppercase tracking-wider text-[#6C665C] font-semibold mb-0.5">
                            Max Rating
                          </p>
                          <p className="font-serif text-2xl sm:text-[1.7rem] font-bold text-[#161615] leading-tight">
                            {stats.maxRating || '-'}
                          </p>
                        </div>

                        {stats.problemsSolved != null && (
                          <div>
                            <p className="font-mono text-[11px] uppercase tracking-wider text-[#6C665C] font-semibold mb-0.5">
                              Solved
                            </p>
                            <p className="text-[16px] font-bold text-[#161615]">
                              {stats.problemsSolved}
                            </p>
                          </div>
                        )}

                        {stats.contests != null && (
                          <div>
                            <p className="font-mono text-[11px] uppercase tracking-wider text-[#6C665C] font-semibold mb-0.5">
                              Contests
                            </p>
                            <p className="text-[16px] font-bold text-[#161615]">
                              {stats.contests}
                            </p>
                          </div>
                        )}

                        {stats.rank && (
                          <div>
                            <p className="font-mono text-[11px] uppercase tracking-wider text-[#6C665C] font-semibold mb-0.5">
                              Rank
                            </p>
                            <p className="text-[16px] font-bold text-[#161615] capitalize">
                              {stats.rank}
                            </p>
                          </div>
                        )}

                        {stats.globalRank && (
                          <div>
                            <p className="font-mono text-[11px] uppercase tracking-wider text-[#6C665C] font-semibold mb-0.5">
                              Global
                            </p>
                            <p className="text-[16px] font-bold text-[#161615]">
                              #{stats.globalRank}
                            </p>
                          </div>
                        )}
                      </div>
                    </a>
                  );
                })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
