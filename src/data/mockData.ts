import type {
  InterviewConfig,
  InterviewRecord,
  QuestionItem,
  RoadmapPhase,
  UserProfile,
} from '../types';

export const DEFAULT_USER_PROFILE: UserProfile = {
  fullName: 'Aarav Sharma',
  email: 'aarav.sharma@iitd.ac.in',
  phone: '+91 98765 43210',
  location: 'New Delhi, India',
  bio: 'Final-year Computer Science undergraduate passionate about scalable backend systems, clean React interfaces, and distributed architectures. Preparing for 2026 campus placements and full-time SDE roles.',
  avatarUrl: '/images/student-avatar.jpg',
  university: 'Indian Institute of Technology Delhi',
  degree: 'B.Tech',
  branch: 'Computer Science & Engineering',
  graduationYear: '2026',
  cgpa: '8.72 / 10',
  targetRole: 'Software Development Engineer (Full-Stack)',
  experienceLevel: 'Final-Year Student / Fresher',
  preferredCompanies: ['Google', 'Microsoft', 'Atlassian', 'Razorpay', 'Stripe'],
  skills: [
    { name: 'React & TypeScript', level: 'Advanced' },
    { name: 'Node.js & Express', level: 'Intermediate' },
    { name: 'Data Structures & Algorithms', level: 'Advanced' },
    { name: 'System Design Basics', level: 'Intermediate' },
    { name: 'PostgreSQL & Redis', level: 'Intermediate' },
    { name: 'Python', level: 'Advanced' },
    { name: 'REST & GraphQL APIs', level: 'Intermediate' },
    { name: 'Docker & Git', level: 'Beginner' },
  ],
  resumeName: 'Aarav_Sharma_SDE_2026.pdf',
  resumeScore: 88,
  weeklyGoalHours: 6,
  weeklyInterviewsGoal: 4,
  linkedinUrl: 'linkedin.com/in/aaravsharma-dev',
  githubUrl: 'github.com/aaravsharma-cs',
  onboarded: true,
  notificationsEnabled: true,
  aiVoiceEnabled: true,
  strictGrammarMode: true,
};

export const DEFAULT_INTERVIEW_CONFIG: InterviewConfig = {
  title: 'Full-Stack SDE Mock Loop',
  category: 'Mixed',
  focusTopics: ['DSA & Algorithms', 'React & Frontend', 'System Design', 'STAR Behavioral'],
  difficulty: 'Intermediate',
  questionCount: 5,
  durationMinutes: 20,
  mode: 'Voice + Text',
  targetRole: 'Software Development Engineer (Full-Stack)',
  persona: 'Maya (Senior Tech Lead)',
};

export const TOPIC_OPTIONS: Record<string, string[]> = {
  Technical: [
    'DSA & Algorithms',
    'React & Frontend',
    'System Design',
    'DBMS & SQL',
    'OS & Concurrency',
    'REST APIs & Security',
  ],
  HR: [
    'Self Introduction',
    'Career Goals',
    'Company Fit',
    'Strengths & Weaknesses',
    'Relocation & Availability',
    'Salary Expectations',
  ],
  Behavioral: [
    'STAR Behavioral',
    'Conflict Resolution',
    'Leadership & Ownership',
    'Tight Deadlines',
    'Handling Failure',
    'Cross-Team Collaboration',
  ],
  Mixed: [
    'DSA & Algorithms',
    'React & Frontend',
    'System Design',
    'DBMS & SQL',
    'STAR Behavioral',
    'Leadership & Ownership',
  ],
};

export const QUESTION_BANK: QuestionItem[] = [
  // Technical
  {
    id: 'q-tech-1',
    category: 'Technical',
    topic: 'React & Frontend',
    difficulty: 'Intermediate',
    prompt:
      'How would you diagnose and optimize unnecessary re-renders in a large React dashboard displaying real-time analytics?',
    hint: 'Mention profiling tools, state colocation, memoization trade-offs (React.memo, useMemo, useCallback), and list virtualization.',
    idealKeywords: ['profiler', 'memo', 'usememo', 'usecallback', 'state', 'virtualization', 'context', 'rerender', 'debounce', 'throttle'],
    sampleDictation:
      'I would first open the React DevTools Profiler to identify which components are re-rendering and how long each commit takes. Then I would move rapidly changing state closer to the leaf components instead of storing it in a global context. For expensive chart transformations I would apply useMemo, wrap pure child cards with React.memo, and use virtualization for long activity tables.',
    modelAnswer:
      'I start by profiling with React DevTools Profiler and checking commit flamegraphs to isolate the real bottlenecks instead of optimizing prematurely. First, I fix state placement by colocating high-frequency updates (like live timers or filter inputs) and splitting monolithic contexts so unrelated subtrees do not subscribe to every tick. Second, I stabilize props passed to expensive widgets using useCallback/useMemo alongside React.memo where profiling shows genuine benefit. Finally, for large real-time feeds, I throttle incoming WebSocket payloads via requestAnimationFrame and virtualize long rows using react-window, verifying the improvement by measuring dropped frames and total commit duration.',
  },
  {
    id: 'q-tech-2',
    category: 'Technical',
    topic: 'System Design',
    difficulty: 'Intermediate',
    prompt:
      'Design a rate limiter for a public REST API handling 50,000 requests per second. Which algorithm and storage layer would you pick, and why?',
    hint: 'Discuss Token Bucket vs. Sliding Window Log, Redis atomic Lua scripts, distributed race conditions, and graceful HTTP 429 responses.',
    idealKeywords: ['redis', 'token bucket', 'sliding window', 'lua', 'atomic', '429', 'distributed', 'latency', 'gateway', 'fail-open'],
    sampleDictation:
      'I would place the rate limiter at the API gateway layer backed by a Redis cluster for low-latency shared counters. Using a token bucket or sliding window counter implemented with atomic Lua scripts prevents race conditions across multiple server nodes. When a client exceeds their quota we return HTTP 429 with a Retry-After header and fail open if Redis experiences a temporary blip.',
    modelAnswer:
      'I would enforce rate limiting at the API gateway layer using a Redis cluster as the distributed counter store to keep p99 overhead under 2 ms. Between algorithms, Token Bucket works well for handling short legitimate bursts while maintaining a steady average rate; for stricter boundary accuracy without high memory usage, Sliding Window Counter is ideal. To avoid race conditions across concurrent gateway nodes, I execute the check-and-decrement logic inside an atomic Redis Lua script. Keys are partitioned by user ID or API key with TTL expiration, responses return HTTP 429 with Retry-After and X-RateLimit headers, and I define a fail-open local fallback policy so a Redis outage does not bring down core traffic.',
  },
  {
    id: 'q-tech-3',
    category: 'Technical',
    topic: 'DSA & Algorithms',
    difficulty: 'Beginner',
    prompt:
      'When would you choose a Hash Map over a Balanced Binary Search Tree? Compare their time complexities and real-world trade-offs.',
    hint: 'Cover average O(1) vs O(log n), worst-case hash collisions, memory overhead, and ordering/range queries.',
    idealKeywords: ['o(1)', 'o(log n)', 'collision', 'order', 'range', 'memory', 'hash', 'sorted', 'cache'],
    sampleDictation:
      'I choose a hash map when I only need fast point lookups, inserts, and deletes in average O(1) time without ordering. I pick a balanced BST when I need sorted iteration, predecessor or successor queries, or range scans in guaranteed O(log n) worst-case time.',
    modelAnswer:
      'A Hash Map gives average O(1) lookup, insertion, and deletion, making it ideal for caching, deduplication, frequency counting, and indexing by exact key. However, it provides no ordering guarantees, has resizing overhead, and can degrade on pathological hash collisions. A Balanced BST (such as a Red-Black Tree or B-Tree variant) guarantees worst-case O(log n) operations while keeping keys sorted—so it excels when you need range queries, ordered traversal, nearest-neighbor lookups, or predictable tail latency without rehashing spikes.',
  },
  {
    id: 'q-tech-4',
    category: 'Technical',
    topic: 'DBMS & SQL',
    difficulty: 'Intermediate',
    prompt:
      'A PostgreSQL query filtering by status and created_at suddenly became slow after the table crossed 10 million rows. How would you investigate and fix it?',
    hint: 'Mention EXPLAIN ANALYZE, sequential scan vs composite B-Tree index, column selectivity order, and avoiding SELECT *.',
    idealKeywords: ['explain', 'analyze', 'index', 'composite', 'b-tree', 'sequential', 'selectivity', 'vacuum', 'partition', 'cardinality'],
    sampleDictation:
      'First I would run EXPLAIN ANALYZE on the query to check whether Postgres is performing a sequential scan or estimating row counts inaccurately. Then I would add a composite B-Tree index ordered by the equality filter status first and the range column created_at second, and verify whether pagination or table partitioning is also needed.',
    modelAnswer:
      'I begin with EXPLAIN (ANALYZE, BUFFERS) to compare planner estimates against actual rows, inspect disk reads, and confirm whether a sequential scan is occurring. If cardinality statistics are stale, I run ANALYZE. Next, I design a composite B-Tree index on (status, created_at DESC)—putting the equality predicate first and the range/sort column second—or a partial index if queries target only active rows (e.g., WHERE status = \'pending\'). Finally, I replace deep OFFSET pagination with keyset cursor pagination, ensure only required columns are selected for index-only scans, and evaluate time-based partitioning if archival retention matters.',
  },
  {
    id: 'q-tech-5',
    category: 'Technical',
    topic: 'OS & Concurrency',
    difficulty: 'Advanced',
    prompt:
      'Explain the difference between concurrency and parallelism, and describe a classic deadlock scenario along with two ways to prevent it.',
    hint: 'Contrast task interleaving vs simultaneous execution, mention Coffman conditions (mutual exclusion, hold-and-wait, no preemption, circular wait), and lock ordering.',
    idealKeywords: ['interleaving', 'simultaneous', 'deadlock', 'circular wait', 'lock ordering', 'mutex', 'timeout', 'coffman', 'thread'],
    sampleDictation:
      'Concurrency is structuring a program to manage multiple tasks by interleaving their execution, even on a single core, while parallelism executes multiple tasks simultaneously across multiple CPU cores. A deadlock happens when Thread A holds Lock 1 waiting for Lock 2 while Thread B holds Lock 2 waiting for Lock 1. We can prevent it using strict global lock ordering or acquiring locks with timeouts.',
    modelAnswer:
      'Concurrency is about dealing with multiple tasks at once through interleaving and cooperative or preemptive scheduling—possible even on one core. Parallelism is executing multiple computations simultaneously across multiple cores or workers. A classic deadlock arises under circular wait: Thread A acquires Mutex 1 and waits for Mutex 2, while Thread B holds Mutex 2 and waits for Mutex 1. Since deadlock requires all four Coffman conditions, we prevent it by breaking circular wait through a strict global lock acquisition order, or by breaking hold-and-wait using try-lock with bounded timeouts and exponential backoff.',
  },
  // Behavioral
  {
    id: 'q-beh-1',
    category: 'Behavioral',
    topic: 'Conflict Resolution',
    difficulty: 'Intermediate',
    prompt:
      'Tell me about a time you disagreed with a teammate on a technical or design decision. How did you handle it and what was the outcome?',
    hint: 'Use STAR (Situation, Task, Action, Result). Stay objective, emphasize data/prototypes over ego, and share a measurable outcome.',
    idealKeywords: ['situation', 'task', 'action', 'result', 'benchmark', 'prototype', 'data', 'aligned', 'compromise', 'team'],
    sampleDictation:
      'During our final-year capstone project, my teammate wanted to store real-time chat messages directly in MongoDB polling every second, whereas I proposed WebSockets backed by Redis pub/sub. Instead of debating opinions, I built a small benchmark comparing latency and CPU load. Both of us reviewed the results showing 70% lower latency and fewer database writes, so we aligned on WebSockets with MongoDB for persistence and delivered the demo two days ahead of schedule.',
    modelAnswer:
      'In our final-year distributed classroom app (Situation), my teammate preferred HTTP polling against MongoDB for simplicity, while I advocated for WebSockets with Redis pub/sub (Task). Rather than turning it into an opinion debate, I proposed a half-day timeboxed spike and defined shared evaluation criteria: p95 delivery latency, backend cost, and implementation complexity (Action). My prototype demonstrated 68% lower message latency and 5x fewer database reads under 200 simulated users. We kept MongoDB for durable history while adopting WebSockets for live fan-out. The app passed our faculty stress test smoothly and we reused the spike rubric for later architecture choices (Result).',
  },
  {
    id: 'q-beh-2',
    category: 'Behavioral',
    topic: 'Leadership & Ownership',
    difficulty: 'Intermediate',
    prompt:
      'Describe a situation where you took ownership of a project problem outside your assigned responsibilities.',
    hint: 'Focus on initiative, communication with stakeholders, what specific action you took, and quantifiable impact.',
    idealKeywords: ['ownership', 'initiative', 'metric', 'deadline', 'team', 'resolved', 'impact', 'percent', 'improved'],
    sampleDictation:
      'While interning on a dashboard team, I noticed our CI build took nearly 18 minutes and slowed everyone down even though my task was only UI components. I profiled the pipeline, parallelized Jest test suites, and added dependency caching. That cut build time down to 5 minutes and saved the team over 3 hours of waiting every day.',
    modelAnswer:
      'During my summer internship, our team was focused on shipping a merchant analytics release, yet CI/CD checks were taking 18 minutes per pull request, causing frequent merge bottlenecks (Situation). Although my assigned ticket was frontend charts, I volunteered to investigate the pipeline during downtime (Task). I profiled the GitHub Actions workflow, added pnpm cache keys, enabled incremental TypeScript builds, and sharded unit tests across parallel runners (Action). Build times dropped from 18 minutes to 4.5 minutes—a 75% reduction—allowing engineers to merge twice as fast ahead of launch week (Result).',
  },
  {
    id: 'q-beh-3',
    category: 'Behavioral',
    topic: 'Handling Failure',
    difficulty: 'Beginner',
    prompt:
      'Tell me about a mistake you made in a project or coding assignment, how you recovered, and what you changed afterward.',
    hint: 'Pick a real, honest mistake (not a humblebrag). Own it clearly, show swift remediation, and highlight a systemic safeguard you added.',
    idealKeywords: ['mistake', 'root cause', 'fixed', 'learned', 'automated', 'test', 'rollback', 'monitoring', 'safeguard'],
    sampleDictation:
      'On a hackathon project I accidentally pushed an API migration without checking backward compatibility, which broke our staging demo right before judging. I immediately rolled back the commit, traced the schema mismatch, and wrote a backward-compatible adapter plus an automated smoke test. Since then I always test migrations on seed snapshots before merging.',
    modelAnswer:
      'Ahead of a campus hackathon final, I merged a database column rename directly into the shared staging branch, breaking the frontend API contract an hour before our live demo (Situation). I owned the outage immediately, reverted the commit to restore service within five minutes, and coordinated a quick backward-compatible dual-read patch (Action). After the event, I documented our migration checklist and added automated API contract smoke tests to CI so breaking schema changes could never sneak through silently again (Result).',
  },
  // HR
  {
    id: 'q-hr-1',
    category: 'HR',
    topic: 'Self Introduction',
    difficulty: 'Beginner',
    prompt:
      'Walk me through your background and tell me why you are excited about this Software Engineering role.',
    hint: 'Follow Present → Past → Future in 60–90 seconds. Highlight 1–2 concrete projects/internships and tie them to the company mission.',
    idealKeywords: ['final-year', 'projects', 'impact', 'internship', 'excited', 'role', 'team', 'scalable', 'value'],
    sampleDictation:
      'I am Aarav Sharma, a final-year B.Tech Computer Science student at IIT Delhi focusing on full-stack engineering and scalable web apps. Last summer I interned building React analytics dashboards that improved load times by 40 percent, and I also built an AI mock interview tool used by 120 peers. I am excited about this role because it blends product craftsmanship with strong distributed systems engineering.',
    modelAnswer:
      'I am Aarav Sharma, a final-year Computer Science student at IIT Delhi specializing in full-stack development and backend performance. Most recently, I interned on a merchant analytics team where I refactored React data views and cut dashboard latency by 40%. Outside class, I co-built a campus study platform serving over 400 weekly active students. I am particularly excited about this Software Development Engineer role because it combines user-facing product ownership with high-scale engineering challenges where I can contribute immediately while learning from experienced mentors.',
  },
  {
    id: 'q-hr-2',
    category: 'HR',
    topic: 'Strengths & Weaknesses',
    difficulty: 'Intermediate',
    prompt:
      'What is your biggest professional strength, and what is one area you are actively working to improve right now?',
    hint: 'Back your strength with proof. Pair your genuine weakness with concrete, visible steps you are currently taking to improve it.',
    idealKeywords: ['strength', 'evidence', 'example', 'improve', 'feedback', 'practice', 'concise', 'actively', 'result'],
    sampleDictation:
      'My biggest strength is breaking ambiguous engineering problems into clear milestones—during my internship I turned a vague dashboard spec into a working MVP in two weeks. One area I am actively improving is keeping my verbal answers concise under pressure. I used to over-explain minor details, so I now practice structured STAR responses twice a week and pause to summarize the key takeaway first.',
    modelAnswer:
      'My strongest asset is structured problem decomposition—I enjoy turning ambiguous product goals into incremental, testable milestones. For example, I turned an open-ended internship prompt into a deployed MVP within two weeks by aligning early with mentors on core metrics. On the growth side, I noticed during mock reviews that I sometimes dive into technical minutiae before stating the high-level takeaway. To fix that, I practice leading with a one-sentence headline, timing my answers to 90 seconds, and tracking filler words after every practice interview.',
  },
  {
    id: 'q-hr-3',
    category: 'HR',
    topic: 'Career Goals',
    difficulty: 'Beginner',
    prompt:
      'Where do you see your engineering career in the next 3 to 5 years, and how does joining our company fit into that vision?',
    hint: 'Show realistic ambition: Year 1 mastery & reliable delivery, Year 2–3 ownership of features/architecture, Year 4–5 mentoring and broad technical impact.',
    idealKeywords: ['master', 'ownership', 'impact', 'architecture', 'mentor', 'growth', 'product', 'learn', 'long-term'],
    sampleDictation:
      'Over the next 18 months I want to become a dependable engineer who ships clean production code and understands your system end to end. In three to five years I hope to lead end-to-end feature architecture, mentor incoming graduates, and drive measurable reliability or user-experience outcomes. Your engineering culture of strong code reviews and customer ownership fits that trajectory really well.',
    modelAnswer:
      'In the first year, my priority is mastering your codebase, engineering standards, and customer workflows so I become a trusted contributor who ships reliable code consistently. By years three to five, I aim to grow into a senior engineer owning end-to-end architecture for high-impact product modules and mentoring new graduates. Joining a team known for high engineering bar and rapid feedback loops gives me the ideal environment to build that foundation.',
  },
];

export const INITIAL_INTERVIEW_HISTORY: InterviewRecord[] = [
  {
    id: 'int-106',
    title: 'Full-Stack SDE Mock Loop',
    date: '2026-12-26',
    category: 'Mixed',
    difficulty: 'Intermediate',
    targetRole: 'Software Development Engineer (Full-Stack)',
    durationMinutes: 25,
    durationUsedMinutes: 22,
    questionCount: 4,
    overallScore: 86,
    percentile: 89,
    verdict: 'Strong Placement Ready',
    dimensions: {
      technicalAccuracy: 88,
      communication: 84,
      grammar: 85,
      vocabulary: 82,
      structure: 90,
    },
    summary:
      'Strong engineering judgment and clear structure across both system design and behavioral prompts. Your React profiling explanation and Redis rate-limiter walkthrough stood out. Tightening filler words and upgrading a few conversational verbs will push you cleanly into the 90+ placement bracket.',
    topStrengths: [
      'Clear STAR sequencing on behavioral conflict scenario with quantified latency metrics',
      'Strong practical knowledge of React Profiler, memoization trade-offs, and Redis Lua atomicity',
      'Balanced pacing—averaged 118 words per response with crisp headline openings',
    ],
    focusAreas: [
      'Eliminate hedging fillers ("basically", "kind of", "actually") during system design explanations',
      'Mention failure modes and observability (metrics/alerts) earlier when designing distributed systems',
      'Swap repetitive phrases like "make faster" and "got fixed" with precise technical verbs',
    ],
    questions: [
      {
        questionId: 'q-tech-1',
        category: 'Technical',
        topic: 'React & Frontend',
        prompt:
          'How would you diagnose and optimize unnecessary re-renders in a large React dashboard displaying real-time analytics?',
        userAnswer:
          'So basically I would first open the React DevTools Profiler to actually see which components are re-rendering unnecessarily. After that, I will move fast-changing state closer to the child components so the whole dashboard does not re-render every second. Also I would use useMemo for heavy chart calculations and React.memo on cards that do not change, and add virtualization for very long tables so the UI feels fast.',
        wordCount: 73,
        durationSeconds: 78,
        score: 88,
        dimensions: {
          technicalAccuracy: 92,
          communication: 85,
          grammar: 82,
          vocabulary: 80,
          structure: 89,
        },
        strengths: [
          'Leads correctly with measurement via React DevTools Profiler',
          'Covers state colocation, memoization hooks, and virtualization',
        ],
        missedConcepts: [
          'Throttling/batching high-frequency WebSocket updates',
          'Splitting monolithic React Context providers',
        ],
        aiFeedback:
          'Excellent technical instincts. Starting with profiling instead of premature memoization signals real-world React maturity. Watch your tense consistency ("would" vs "will") and trim opening fillers.',
        fillerWordsFound: [
          { word: 'basically', count: 1 },
          { word: 'actually', count: 1 },
        ],
        grammarCorrections: [
          {
            id: 'gc-1',
            original: 'So basically I would first open the React DevTools Profiler to actually see',
            corrected: 'First, I would open the React DevTools Profiler to pinpoint',
            issueType: 'Filler Word',
            explanation: 'Removes weak fillers ("so basically", "actually") and opens with a decisive action verb.',
          },
          {
            id: 'gc-2',
            original: 'After that, I will move fast-changing state',
            corrected: 'Next, I would colocate high-frequency state',
            issueType: 'Tense',
            explanation: 'Maintains consistent conditional tense ("would") matching the hypothetical prompt.',
          },
        ],
        vocabSuggestions: [
          {
            id: 'vs-1',
            weakPhrase: 'heavy chart calculations',
            strongPhrase: 'expensive data transformations',
            category: 'Technical Precision',
            example: 'Memoize expensive data transformations using useMemo.',
          },
          {
            id: 'vs-2',
            weakPhrase: 'so the UI feels fast',
            strongPhrase: 'to preserve a smooth 60 fps commit budget',
            category: 'Executive Tone',
            example: 'Virtualize large tables to preserve a smooth 60 fps frame budget.',
          },
        ],
        improvedAnswerConcise:
          'First, I would profile commit times in React DevTools to pinpoint unnecessary re-renders. Then I would colocate fast-updating state inside leaf components, memoize expensive chart transformations with useMemo and React.memo, and virtualize long rows to keep rendering responsive.',
        improvedAnswerTechnical:
          'I start by capturing a flamegraph in React DevTools Profiler to locate wasted renders and measure commit duration. Next, I split high-frequency state out of shared contexts and colocate updates at the leaf level. For CPU-intensive chart aggregations I apply useMemo, stabilize callbacks passed to React.memo cards, and throttle live stream ticks. Finally, I virtualize long tables to maintain 60 fps performance.',
        improvedAnswerExecutive:
          'My approach is strictly data-driven: profile first, isolate state, then optimize the heaviest render paths. Using React DevTools Profiler, I identify wasted commits, colocate real-time state updates, selectively apply memoization to expensive analytics transforms, and virtualize large data tables—validating every change against frame rate and commit time improvements.',
        coachReviewed: false,
      },
      {
        questionId: 'q-tech-2',
        category: 'Technical',
        topic: 'System Design',
        prompt:
          'Design a rate limiter for a public REST API handling 50,000 requests per second. Which algorithm and storage layer would you pick, and why?',
        userAnswer:
          'For 50k RPS, I would put the rate limiter at the API gateway and store counters in a Redis cluster because it is super fast in memory. I prefer the token bucket algorithm since it handles bursts nicely without blocking real users immediately. To make sure two servers do not update the same count wrongly, I would use atomic Lua scripts in Redis. If limit is crossed, we send HTTP 429 with Retry-After header.',
        wordCount: 78,
        durationSeconds: 95,
        score: 85,
        dimensions: {
          technicalAccuracy: 87,
          communication: 84,
          grammar: 82,
          vocabulary: 80,
          structure: 88,
        },
        strengths: [
          'Correctly places limiter at the API gateway tier backed by Redis',
          'Calls out distributed race conditions and atomic Lua scripting',
        ],
        missedConcepts: [
          'Fail-open vs fail-closed resilience when Redis becomes unreachable',
          'Memory bounding via TTL and key sharding strategy',
        ],
        aiFeedback:
          'Solid core architecture for a high-throughput interview question. Adding a single sentence about Redis outage behavior (fail-open fallback) and p99 latency targets will elevate this to a Staff-level answer.',
        fillerWordsFound: [{ word: 'super', count: 1 }],
        grammarCorrections: [
          {
            id: 'gc-3',
            original: 'do not update the same count wrongly',
            corrected: 'do not introduce race conditions on shared counters',
            issueType: 'Clarity',
            explanation: 'Replaces informal phrasing ("wrongly") with exact distributed systems terminology.',
          },
          {
            id: 'gc-4',
            original: 'If limit is crossed, we send HTTP 429 with Retry-After header.',
            corrected: 'When the quota is exceeded, the gateway returns HTTP 429 with a Retry-After header.',
            issueType: 'Grammar',
            explanation: 'Adds missing articles ("the", "a") and keeps the subject precise.',
          },
        ],
        vocabSuggestions: [
          {
            id: 'vs-3',
            weakPhrase: 'super fast in memory',
            strongPhrase: 'sub-millisecond in-memory throughput',
            category: 'Technical Precision',
            example: 'Redis delivers sub-millisecond in-memory throughput across sharded nodes.',
          },
          {
            id: 'vs-4',
            weakPhrase: 'handles bursts nicely',
            strongPhrase: 'accommodates controlled traffic bursts',
            category: 'Executive Tone',
            example: 'Token Bucket accommodates controlled traffic bursts while capping sustained load.',
          },
        ],
        improvedAnswerConcise:
          'I would enforce rate limiting at the API gateway backed by a sharded Redis cluster using the Token Bucket algorithm to allow short bursts. Atomic Lua scripts prevent race conditions across nodes, and exceeded quotas return HTTP 429 with a Retry-After header.',
        improvedAnswerTechnical:
          'At 50,000 RPS, I would place a Token Bucket rate limiter at the API gateway layer backed by a Redis cluster for sub-millisecond shared state. Executing token refills and decrements inside an atomic Redis Lua script eliminates cross-node race conditions. Keys expire via TTL to bound memory. Over-quota requests receive HTTP 429 with Retry-After and X-RateLimit headers, paired with a fail-open local fallback if Redis degrades.',
        improvedAnswerExecutive:
          'To protect API reliability without penalizing legitimate traffic, I would run a distributed Token Bucket limiter at the API gateway using Redis for low-latency coordination. Atomic Lua scripts guarantee accuracy under concurrency, HTTP 429 headers guide clients gracefully, and a fail-open fallback keeps core traffic resilient during cache outages.',
        coachReviewed: false,
      },
      {
        questionId: 'q-beh-1',
        category: 'Behavioral',
        topic: 'Conflict Resolution',
        prompt:
          'Tell me about a time you disagreed with a teammate on a technical or design decision. How did you handle it and what was the outcome?',
        userAnswer:
          'In our capstone project, my teammate wanted to use simple HTTP polling with MongoDB for chat messages, while I thought WebSockets with Redis pub/sub would scale better. Instead of arguing, I proposed we build a quick prototype to test both. The benchmark showed WebSockets reduced latency by 68% and database reads by 5x. We agreed to use WebSockets for live delivery and MongoDB for storing chat history, and our demo worked smoothly.',
        wordCount: 77,
        durationSeconds: 84,
        score: 90,
        dimensions: {
          technicalAccuracy: 88,
          communication: 90,
          grammar: 91,
          vocabulary: 86,
          structure: 94,
        },
        strengths: [
          'Exemplary STAR structure with clear tension, objective resolution, and quantified metrics',
          'Collaborative framing—"Instead of arguing, I proposed..."—shows strong teamwork',
        ],
        missedConcepts: ['Briefly note what you learned or reused in future design reviews'],
        aiFeedback:
          'One of your strongest answers yet! Evidence-driven disagreement resolution is exactly what top engineering interviewers look for.',
        fillerWordsFound: [],
        grammarCorrections: [
          {
            id: 'gc-5',
            original: 'and our demo worked smoothly',
            corrected: 'and our final evaluation passed stress testing with zero dropped messages',
            issueType: 'Tone',
            explanation: 'Concludes with a crisp, measurable result instead of a generic phrase.',
          },
        ],
        vocabSuggestions: [
          {
            id: 'vs-5',
            weakPhrase: 'build a quick prototype',
            strongPhrase: 'run a timeboxed benchmark spike',
            category: 'Impact Verb',
            example: 'I proposed we run a half-day timeboxed benchmark spike.',
          },
        ],
        improvedAnswerConcise:
          'When my teammate favored HTTP polling over WebSockets for our capstone chat app, I proposed a quick benchmark spike. Measuring 68% lower latency and 5x fewer DB reads aligned the team around WebSockets for live delivery and MongoDB for persistence.',
        improvedAnswerTechnical:
          'During our capstone architecture review, my teammate preferred MongoDB HTTP polling while I advocated for WebSockets over Redis pub/sub. I suggested a half-day timeboxed spike against 200 simulated clients. Benchmarks showed 68% lower p95 latency and 5x fewer database reads. We combined both strengths—WebSockets for real-time fan-out and MongoDB for durable persistence—passing faculty stress tests smoothly.',
        improvedAnswerExecutive:
          'I resolved a design disagreement with data rather than debate. Facing conflicting opinions on polling versus WebSockets, I aligned my teammate on evaluation criteria, executed a rapid benchmark spike showing 68% latency savings, and shipped a hybrid solution that delivered both speed and reliability.',
        coachReviewed: true,
      },
      {
        questionId: 'q-hr-2',
        category: 'HR',
        topic: 'Strengths & Weaknesses',
        prompt:
          'What is your biggest professional strength, and what is one area you are actively working to improve right now?',
        userAnswer:
          'My main strength is breaking down confusing requirements into small deliverable tasks. For example, in my internship I turned a vague dashboard brief into a working MVP within two weeks. My weakness is that sometimes I talk a bit too long when explaining technical things. I am fixing it by practicing 90-second STAR answers every week and pausing before speaking.',
        wordCount: 64,
        durationSeconds: 66,
        score: 81,
        dimensions: {
          technicalAccuracy: 83,
          communication: 79,
          grammar: 86,
          vocabulary: 79,
          structure: 87,
        },
        strengths: [
          'Pairs strength directly with a concrete internship outcome',
          'Honest, relatable growth area backed by a real habit',
        ],
        missedConcepts: ['Mention measurable progress made so far on conciseness'],
        aiFeedback:
          'Authentic and grounded answer. Replace informal words like "things" and "fixing it" with polished professional phrasing to sound more executive.',
        fillerWordsFound: [{ word: 'a bit', count: 1 }],
        grammarCorrections: [
          {
            id: 'gc-6',
            original: 'explaining technical things. I am fixing it by practicing',
            corrected: 'explaining technical trade-offs. I am actively improving this by practicing',
            issueType: 'Tone',
            explanation: 'Avoids vague nouns ("things") and uses proactive growth language.',
          },
        ],
        vocabSuggestions: [
          {
            id: 'vs-6',
            weakPhrase: 'confusing requirements',
            strongPhrase: 'ambiguous product specifications',
            category: 'Executive Tone',
            example: 'My strength is decomposing ambiguous product specifications into testable milestones.',
          },
        ],
        improvedAnswerConcise:
          'My greatest strength is decomposing ambiguous requirements into clear milestones—demonstrated when I delivered an internship dashboard MVP in two weeks. I am currently refining my executive conciseness by leading with the headline takeaway and timing mock responses to 90 seconds.',
        improvedAnswerTechnical:
          'I excel at breaking ambiguous engineering specs into incremental, testable milestones; during my internship, that discipline took a dashboard concept to a deployed MVP in two weeks. My growth focus is concise technical storytelling—leading with architecture outcomes before diving into implementation details, which I track weekly in mock reviews.',
        improvedAnswerExecutive:
          'I bring structured execution to ambiguous problems, turning vague briefs into shipped value within two weeks during my last internship. Alongside that, I am honing executive brevity by leading with a one-sentence summary and keeping answers crisp under 90 seconds.',
        coachReviewed: false,
      },
    ],
  },
  {
    id: 'int-105',
    title: 'Core DBMS & SQL Deep Dive',
    date: '2026-12-22',
    category: 'Technical',
    difficulty: 'Intermediate',
    targetRole: 'Software Development Engineer (Full-Stack)',
    durationMinutes: 20,
    durationUsedMinutes: 19,
    questionCount: 4,
    overallScore: 81,
    percentile: 82,
    verdict: 'Placement Ready',
    dimensions: {
      technicalAccuracy: 84,
      communication: 79,
      grammar: 82,
      vocabulary: 77,
      structure: 83,
    },
    summary:
      'Solid grasp of indexing, transactions, and isolation levels. Good progression from earlier rounds; keep practicing verbalizing EXPLAIN ANALYZE output cleanly.',
    topStrengths: [
      'Accurate composite B-Tree column ordering explanation',
      'Strong understanding of ACID isolation anomalies',
    ],
    focusAreas: [
      'Articulate cursor pagination vs OFFSET trade-offs more concisely',
      'Increase technical vocabulary precision',
    ],
    questions: [
      {
        questionId: 'q-tech-4',
        category: 'Technical',
        topic: 'DBMS & SQL',
        prompt:
          'A PostgreSQL query filtering by status and created_at suddenly became slow after the table crossed 10 million rows. How would you investigate and fix it?',
        userAnswer:
          'First I run EXPLAIN ANALYZE to see if Postgres is doing a full table scan. Then I create an index on status and created_at. Also I would check if the query is using LIMIT and OFFSET for pagination and change it to cursor pagination because OFFSET gets very slow on huge tables.',
        wordCount: 54,
        durationSeconds: 68,
        score: 81,
        dimensions: {
          technicalAccuracy: 84,
          communication: 79,
          grammar: 82,
          vocabulary: 77,
          structure: 83,
        },
        strengths: ['Identifies EXPLAIN ANALYZE, composite indexing, and keyset pagination'],
        missedConcepts: ['Partial indexes and stale statistics via ANALYZE'],
        aiFeedback: 'Clear diagnostic flow. State why column order matters in the composite index (equality before range).',
        fillerWordsFound: [],
        grammarCorrections: [
          {
            id: 'gc-db-1',
            original: 'Also I would check if the query is using LIMIT and OFFSET',
            corrected: 'Additionally, I would verify whether deep OFFSET pagination is causing wasted scans',
            issueType: 'Clarity',
            explanation: 'Smooth academic transition with clearer cause-and-effect framing.',
          },
        ],
        vocabSuggestions: [
          {
            id: 'vs-db-1',
            weakPhrase: 'full table scan',
            strongPhrase: 'sequential scan',
            category: 'Technical Precision',
            example: 'Confirm in the query plan whether Postgres falls back to a sequential scan.',
          },
        ],
        improvedAnswerConcise:
          'I would inspect EXPLAIN (ANALYZE, BUFFERS) to spot sequential scans, add a composite B-Tree index on (status, created_at DESC), and replace deep OFFSET pagination with keyset cursor pagination.',
        improvedAnswerTechnical:
          'I run EXPLAIN (ANALYZE, BUFFERS) to catch sequential scans or stale row estimates. Next, I refresh stats via ANALYZE and add a composite index on (status, created_at DESC)—equality predicate first—or a partial index for active states. Finally, I migrate deep OFFSET queries to keyset pagination for consistent latency.',
        improvedAnswerExecutive:
          'I verify the bottleneck with EXPLAIN ANALYZE, align a targeted composite index to the query filter order, and switch pagination to cursors so read latency stays flat as row counts scale.',
        coachReviewed: false,
      },
    ],
  },
  {
    id: 'int-104',
    title: 'Behavioral Leadership Round',
    date: '2026-12-18',
    category: 'Behavioral',
    difficulty: 'Intermediate',
    targetRole: 'Software Development Engineer (Full-Stack)',
    durationMinutes: 15,
    durationUsedMinutes: 14,
    questionCount: 3,
    overallScore: 76,
    percentile: 74,
    verdict: 'Placement Ready',
    dimensions: {
      technicalAccuracy: 74,
      communication: 78,
      grammar: 79,
      vocabulary: 73,
      structure: 78,
    },
    summary:
      'Authentic stories with strong ownership. Focus on quantifying results clearly and tightening setup context to under 20 seconds.',
    topStrengths: ['Genuine ownership example from internship CI optimization'],
    focusAreas: ['Lead with impact metrics in the final sentence of STAR stories'],
    questions: [],
  },
  {
    id: 'int-103',
    title: 'Algorithms & Data Structures Sprint',
    date: '2026-12-13',
    category: 'Technical',
    difficulty: 'Advanced',
    targetRole: 'Software Development Engineer (Full-Stack)',
    durationMinutes: 25,
    durationUsedMinutes: 25,
    questionCount: 5,
    overallScore: 73,
    percentile: 68,
    verdict: 'Promising Progress',
    dimensions: {
      technicalAccuracy: 78,
      communication: 70,
      grammar: 74,
      vocabulary: 71,
      structure: 72,
    },
    summary:
      'Accurate complexity reasoning on graph and DP problems; narration while thinking aloud could be calmer and better structured.',
    topStrengths: ['Solid edge-case checks before coding logic'],
    focusAreas: ['Narrate brute-force baseline before optimizing to O(n log n)'],
    questions: [],
  },
  {
    id: 'int-102',
    title: 'HR Screening & Fit Check',
    date: '2026-12-08',
    category: 'HR',
    difficulty: 'Beginner',
    targetRole: 'Software Development Engineer (Full-Stack)',
    durationMinutes: 15,
    durationUsedMinutes: 13,
    questionCount: 4,
    overallScore: 68,
    percentile: 59,
    verdict: 'Promising Progress',
    dimensions: {
      technicalAccuracy: 64,
      communication: 71,
      grammar: 72,
      vocabulary: 65,
      structure: 69,
    },
    summary:
      'Warm, enthusiastic tone. Practice tailoring your 3–5 year career goals specifically to the target engineering role.',
    topStrengths: ['Confident and approachable tone during introduction'],
    focusAreas: ['Trim repetition and reduce filler phrases during open-ended prompts'],
    questions: [],
  },
  {
    id: 'int-101',
    title: 'Baseline Diagnostic Interview',
    date: '2026-12-02',
    category: 'Mixed',
    difficulty: 'Beginner',
    targetRole: 'Software Development Engineer (Full-Stack)',
    durationMinutes: 20,
    durationUsedMinutes: 18,
    questionCount: 4,
    overallScore: 62,
    percentile: 48,
    verdict: 'Needs Focused Practice',
    dimensions: {
      technicalAccuracy: 64,
      communication: 59,
      grammar: 63,
      vocabulary: 60,
      structure: 61,
    },
    summary:
      'Great baseline benchmark! Core CS fundamentals are present, giving you a strong foundation to build concise communication and STAR structure.',
    topStrengths: ['Strong willingness to tackle unfamiliar system prompts'],
    focusAreas: ['Use structured answer templates (Headline → Details → Impact)'],
    questions: [],
  },
];

export const INITIAL_ROADMAP_PHASES: RoadmapPhase[] = [
  {
    id: 'phase-1',
    weekLabel: 'Week 1',
    title: 'Structure & Communication Foundations',
    subtitle: 'Eliminate filler words and build crisp 60–90 second answer openings.',
    targetOutcome: 'Reach 85+ in Answer Structure & Grammar',
    tasks: [
      {
        id: 'task-1',
        title: 'Eliminate top 5 verbal fillers in mock answers',
        description: 'Review your flagged phrases ("basically", "actually", "a bit") in Communication Coach and practice pausing cleanly instead.',
        category: 'Communication',
        estimatedMinutes: 25,
        priority: 'High',
        completed: true,
        resourceLabel: 'Open Coach Studio',
      },
      {
        id: 'task-2',
        title: 'Complete 1 STAR Behavioral drill on conflict & failure',
        description: 'Practice quantifying the final Result metric in under 2 sentences for every behavioral story.',
        category: 'Behavioral',
        estimatedMinutes: 20,
        priority: 'High',
        completed: true,
        practiceConfig: {
          title: 'STAR Behavioral Sprint',
          category: 'Behavioral',
          focusTopics: ['Conflict Resolution', 'Handling Failure'],
          difficulty: 'Intermediate',
          questionCount: 3,
          durationMinutes: 15,
        },
      },
      {
        id: 'task-3',
        title: 'Consistent tense & article polish exercise',
        description: 'Re-read 3 graded answers from your last loop to keep conditional tense ("would") consistent throughout hypothetical prompts.',
        category: 'Grammar',
        estimatedMinutes: 15,
        priority: 'Medium',
        completed: false,
      },
    ],
  },
  {
    id: 'phase-2',
    weekLabel: 'Week 2',
    title: 'System Design Resilience & Trade-offs',
    subtitle: 'Move beyond happy-path designs to failure modes, latency targets, and scaling.',
    targetOutcome: 'Score 85+ on Intermediate System Design questions',
    tasks: [
      {
        id: 'task-4',
        title: 'Master fail-open vs. fail-closed patterns',
        description: 'Add a 2-sentence resilience & observability note to rate limiters, caches, and queue workers.',
        category: 'System Design',
        estimatedMinutes: 35,
        priority: 'High',
        completed: false,
        practiceConfig: {
          title: 'System Design Trade-offs Mock',
          category: 'Technical',
          focusTopics: ['System Design', 'REST APIs & Security'],
          difficulty: 'Intermediate',
          questionCount: 3,
          durationMinutes: 20,
        },
      },
      {
        id: 'task-5',
        title: 'Vocabulary upgrade: Precision engineering verbs',
        description: 'Replace generic words like "make faster", "huge table", and "wrongly" with benchmarked technical terminology.',
        category: 'Communication',
        estimatedMinutes: 20,
        priority: 'Medium',
        completed: false,
      },
      {
        id: 'task-6',
        title: 'Run a 4-question DBMS & Indexing interview',
        description: 'Articulate EXPLAIN ANALYZE output, composite B-Tree ordering, and keyset cursor pagination clearly.',
        category: 'Technical',
        estimatedMinutes: 25,
        priority: 'High',
        completed: true,
        practiceConfig: {
          title: 'PostgreSQL Query Tuning Loop',
          category: 'Technical',
          focusTopics: ['DBMS & SQL'],
          difficulty: 'Intermediate',
          questionCount: 4,
          durationMinutes: 20,
        },
      },
    ],
  },
  {
    id: 'phase-3',
    weekLabel: 'Week 3',
    title: 'Advanced Full-Stack & Concurrency',
    subtitle: 'Level up for Tier-1 product engineering rounds with harder follow-ups.',
    targetOutcome: 'Handle Advanced prompts with calm think-aloud narration',
    tasks: [
      {
        id: 'task-7',
        title: 'Practice OS concurrency & deadlock prevention',
        description: 'Explain Coffman conditions, mutex ordering, and try-lock backoff with crisp real-world analogies.',
        category: 'Technical',
        estimatedMinutes: 30,
        priority: 'High',
        completed: false,
        practiceConfig: {
          title: 'Advanced OS & Concurrency Round',
          category: 'Technical',
          focusTopics: ['OS & Concurrency', 'DSA & Algorithms'],
          difficulty: 'Advanced',
          questionCount: 3,
          durationMinutes: 20,
        },
      },
      {
        id: 'task-8',
        title: 'Full-Loop simulation under strict 20-minute timer',
        description: 'Complete a realistic Mixed interview combining Technical, Behavioral, and HR prompts back-to-back.',
        category: 'Technical',
        estimatedMinutes: 20,
        priority: 'High',
        completed: false,
        practiceConfig: {
          title: 'Placement Simulation Loop',
          category: 'Mixed',
          focusTopics: ['DSA & Algorithms', 'React & Frontend', 'System Design', 'STAR Behavioral'],
          difficulty: 'Advanced',
          questionCount: 5,
          durationMinutes: 20,
        },
      },
    ],
  },
  {
    id: 'phase-4',
    weekLabel: 'Week 4',
    title: 'Executive Polish & Final Placement Readiness',
    subtitle: 'Calibrate HR storytelling, salary framing, and high-confidence closing questions.',
    targetOutcome: 'Achieve consistent 90%+ Strong Placement Ready badge',
    tasks: [
      {
        id: 'task-9',
        title: 'Refine 60-second "Tell me about yourself" pitch',
        description: 'Lock in a memorable Present → Past → Future intro tailored to your top 3 target companies.',
        category: 'Behavioral',
        estimatedMinutes: 20,
        priority: 'Medium',
        completed: false,
        practiceConfig: {
          title: 'Final HR Polish Session',
          category: 'HR',
          focusTopics: ['Self Introduction', 'Career Goals', 'Strengths & Weaknesses'],
          difficulty: 'Intermediate',
          questionCount: 3,
          durationMinutes: 15,
        },
      },
      {
        id: 'task-10',
        title: 'Final Mock Readiness Benchmark',
        description: 'Take a comprehensive final benchmark and verify all 5 rubric dimensions exceed 85%.',
        category: 'Communication',
        estimatedMinutes: 25,
        priority: 'Medium',
        completed: false,
      },
    ],
  },
];

export const WEAK_AREAS_DATA = [
  {
    title: 'Vocabulary Precision',
    currentScore: 76,
    targetScore: 88,
    impact: 'High Impact',
    summary: 'Occasional conversational phrasing ("super fast", "make better") reduces technical polish.',
    color: '#7C3AED',
  },
  {
    title: 'Filler Word Control',
    currentScore: 79,
    targetScore: 90,
    impact: 'Medium Impact',
    summary: 'Uses "basically" or "actually" when transitioning into complex system trade-offs.',
    color: '#4F46E5',
  },
  {
    title: 'Failure Mode Depth',
    currentScore: 74,
    targetScore: 86,
    impact: 'High Impact',
    summary: 'Covers happy-path designs cleanly; add outage fallback and monitoring sooner.',
    color: '#0EA5E9',
  },
];

export const COMPANY_LOGOS = [
  'Google',
  'Microsoft',
  'Atlassian',
  'Razorpay',
  'Stripe',
  'Amazon',
];
