/* ==========================================================================
   Cathedral EdTech & Library Menu — Structured Content & Defaults
   ========================================================================== */

window.CATHEDRAL_DATA = {
  coachEmail: 'kbohannon@gocathedral.com',
  coachName: 'Mrs. Krista Bohannon',
  schoolName: 'Cathedral High School',
  timezone: 'America/Indiana/Indianapolis',

  categories: [
    { id: 'all', label: 'All' },
    { id: 'Canvas LMS', label: 'Canvas LMS' },
    { id: 'AI Literacy (CTRL+THINK)', label: 'AI Literacy (CTRL+THINK)' },
    { id: 'Google LTI & Studio', label: 'Google LTI & Studio' },
    { id: 'Library & IndyPL', label: 'Library & IndyPL' },
    { id: 'Classroom Quick Wins', label: 'Classroom Quick Wins' }
  ],

  defaultSchedule: {
    weekLabel: 'This Week in the Library & Learning Commons',
    officeHoursBadge: 'Drop-In: 7:30 AM – 3:30 PM',
    officeNote: 'No appointment required for Pop-Up PD or Open-Gym — bring your laptop, coffee, and one live class task.',
    sessions: [
      {
        id: 'pd-studio',
        tag: 'Pop-Up PD',
        title: 'Canvas Studio Quick Win',
        when: 'Tue • Periods 3 & 4 (15-min loops)',
        location: 'Library Media Lab',
        description: 'Turn any YouTube or teacher clip into an auto-graded check-for-understanding quiz in under 5 minutes.'
      },
      {
        id: 'pd-lti',
        tag: 'Quick Checkup',
        title: 'Google LTI Checkup',
        when: 'Wed • Before School (7:30–8:00 AM)',
        location: 'Learning Commons Tables',
        description: 'Fix permission headaches, set up Google Assignments LTI 1.3 copies, and speed up Doc grading.'
      },
      {
        id: 'pd-opengym',
        tag: 'Open-Gym',
        title: 'Tech Open-Gym Drop-In',
        when: 'Thu • Periods 5–7 & After School',
        location: 'Library Coach Desk',
        description: 'Bring anything: Canvas homepages, cross-listing, CTRL+THINK prompts, or quick SSR book pulls.'
      }
    ]
  },

  periodTimes: {
    'Before School (7:30 AM)': { start: '073000', end: '075000' },
    'Period 1 (8:00 AM)': { start: '080000', end: '082000' },
    'Period 2 (8:55 AM)': { start: '085500', end: '091500' },
    'Period 3 (9:50 AM)': { start: '095000', end: '101000' },
    'Period 4 (10:45 AM)': { start: '104500', end: '110500' },
    'Period 5 (11:40 AM)': { start: '114000', end: '120000' },
    'Period 6 (12:35 PM)': { start: '123500', end: '125500' },
    'Period 7 (1:30 PM)': { start: '133000', end: '135000' },
    'After School (3:15 PM)': { start: '151500', end: '153500' }
  },

  recipes: [
    {
      id: 'canvas-homepage-spark',
      title: 'Build a Clean Canvas Homepage in 5 Minutes (HTML Spark)',
      category: 'Canvas LMS',
      accent: 'navy',
      time: '5 min',
      difficulty: 'Beginner',
      requestType: '15-Min Canvas Walkthrough',
      why: 'Students instantly see today’s agenda, key links, and office hours without scrolling through a wall of modules.',
      tags: ['homepage', 'banner', 'front page', 'navigation', 'html'],
      steps: [
        {
          title: 'Create a dedicated Home Page',
          path: 'Pages → View All Pages → + Page',
          detail: 'Name it "Course Home" and drop in your Cathedral Navy banner, a 3-button row (Modules, Syllabus, Contact), and a short weekly overview.'
        },
        {
          title: 'Paste the clean HTML Spark block (optional)',
          path: 'Rich Content Editor → </> Raw HTML Editor',
          detail: 'Switch to HTML view to paste a mobile-friendly 3-column button bar that scales smoothly on student iPads without tables.'
        },
        {
          title: 'Save, Publish, and Mark as Front Page',
          path: 'Save & Publish → ⋮ (Three Dots) → Use as Front Page',
          detail: 'Canvas will only let you choose a published page as the Front Page.'
        },
        {
          title: 'Set the Course Home Page',
          path: 'Home → Choose Home Page → Pages Front Page → Save',
          detail: 'Click Home in course navigation and confirm your new page loads immediately in Student View.'
        }
      ],
      proTip: 'Keep only 4–5 items visible in your left Course Navigation (Home, Modules, Grades, Syllabus, Library/IndyPL). Hide Files and Pages so students never wander into drafts.',
      gotcha: 'Skipping "Publish" on the page makes the "Use as Front Page" option disappear from the three-dot menu.'
    },
    {
      id: 'canvas-studio-quizzes',
      title: 'Interactive Video Quizzes with Canvas Studio',
      category: 'Google LTI & Studio',
      accent: 'teal',
      time: '5 min',
      difficulty: 'Intermediate',
      requestType: '15-Min Canvas Walkthrough',
      why: 'Turns passive video watching into active checkpoints that auto-sync straight to your Canvas Gradebook.',
      tags: ['video', 'quiz', 'studio', 'youtube', 'flipped', 'autograde'],
      steps: [
        {
          title: 'Add your clip to Canvas Studio',
          path: 'Global Nav → Studio → + Add → Paste YouTube URL or Upload',
          detail: 'Import a short YouTube clip or upload your own 3-minute mini-lesson directly into your Studio library.'
        },
        {
          title: 'Build the embedded quiz',
          path: 'Studio Video Card → ⋮ → Create Quiz',
          detail: 'Give the quiz a clear title and toggle "Hide question markers on timeline" if you want students to watch carefully.'
        },
        {
          title: 'Drop 3–4 quick checkpoints on the timeline',
          path: 'Scrub timeline → + Icon → Multiple Choice / True-False',
          detail: 'Space questions every 60–90 seconds so students stay engaged, then click Save.'
        },
        {
          title: 'Assign as an External Tool for Gradebook sync',
          path: 'Assignments → + Assignment → Submission Type: External Tool → Find → Canvas Studio',
          detail: 'Select your video, switch to the "Video Quiz Embed" tab, pick your quiz, and click Embed + Save & Publish.'
        }
      ],
      proTip: 'Use the "Insights" tab inside the embedded assignment to see the exact timestamp where students paused or rewatched — instant bell-ringer data for tomorrow.',
      gotcha: 'Embedding a Studio video inside the top text box (Rich Content Editor) will NOT pass grades to the Gradebook. Always use Submission Type → External Tool.'
    },
    {
      id: 'google-lti-cloud',
      title: 'Seamless Google Drive LTI Cloud Assignments',
      category: 'Google LTI & Studio',
      accent: 'teal',
      time: '4 min',
      difficulty: 'Beginner',
      requestType: '15-Min Canvas Walkthrough',
      why: 'Every student automatically receives their own editable Google Doc or Slide copy — zero "Can I have edit access?" emails.',
      tags: ['google', 'drive', 'docs', 'slides', 'lti', 'cloud assignment'],
      steps: [
        {
          title: 'Prep your master Google template',
          path: 'Google Drive → Template Doc / Slides',
          detail: 'Keep your template in a dedicated "Canvas Templates" folder in your Cathedral Google Drive so it never gets moved or deleted.'
        },
        {
          title: 'Create the Canvas Assignment using External Tool',
          path: 'Assignments → + Assignment → Submission Type: External Tool → Find',
          detail: 'Choose "Google Assignments (LTI 1.3)" from the tool list and sign in with your @gocathedral.com account if prompted.'
        },
        {
          title: 'Attach your template file',
          path: 'Google Assignments Window → Attach → Select Template → Create',
          detail: 'Set points and due date, then click Select back in Canvas to lock in the LTI link.'
        },
        {
          title: 'Decide on SpeedGrader vs. Google Grader',
          path: 'Canvas Assignment Settings → Save & Publish',
          detail: 'Check "Load This Tool In A New Tab" for smoother editing on student iPads and full-screen grading.'
        }
      ],
      proTip: 'Check "Load This Tool In A New Tab" every time — iPad Safari handles Google Docs much cleaner in a full tab than inside a narrow Canvas iframe.',
      gotcha: 'Never switch between the old "Google Drive Cloud Assignment" and "Google Assignments (LTI 1.3)" mid-assignment; stick with LTI 1.3 for reliable permissions.'
    },
    {
      id: 'speedgrader-power-moves',
      title: 'SpeedGrader Power Moves (Voice Notes + Rubric Clicks)',
      category: 'Canvas LMS',
      accent: 'navy',
      time: '3 min',
      difficulty: 'Beginner',
      requestType: '15-Min Canvas Walkthrough',
      why: 'Cuts essay and project grading time in half while giving students warmer, clearer feedback they actually listen to.',
      tags: ['speedgrader', 'grading', 'voice', 'rubric', 'comment library'],
      steps: [
        {
          title: 'Attach a rubric that calculates the score',
          path: 'Assignment → + Rubric → Check "Use this rubric for assignment grading"',
          detail: 'Checking that single box lets you click criterion boxes in SpeedGrader and automatically total the grade.'
        },
        {
          title: 'Turn on Keyboard Shortcuts in SpeedGrader',
          path: 'SpeedGrader → Press J (Next) / K (Previous) / C (Comment)',
          detail: 'Keep your hands on the keyboard to glide through submissions without hunting for tiny arrows.'
        },
        {
          title: 'Drop a 20-second Voice Comment',
          path: 'Right Sidebar → Media Comment Icon (Play/Mic) → Record Audio',
          detail: 'Speak two glows and one grow in 20 seconds instead of typing a three-paragraph critique.'
        },
        {
          title: 'Save repeat phrases to your Comment Library',
          path: 'Comment Box → Speech-Bubble Library Icon → + Add to Library',
          detail: 'Store your top 5 MLA, thesis, or lab-report reminders for 1-click insertion across every section.'
        }
      ],
      proTip: 'Use the "Hide Grades" eyeball icon in the Gradebook header while grading a big essay, then click "Post Grades" once all sections are done so everyone gets feedback together.',
      gotcha: 'If you forget to click "Save" at the bottom of the rubric panel in SpeedGrader, your clicked rubric scores will not transfer to the grade box.'
    },
    {
      id: 'cross-list-sections',
      title: 'Cross-List Multiple Sections Without Losing Grades',
      category: 'Canvas LMS',
      accent: 'navy',
      time: '4 min',
      difficulty: 'Intermediate',
      requestType: '15-Min Canvas Walkthrough',
      why: 'Manage one master Canvas course for all sections of the same prep instead of copying every page and quiz four times.',
      tags: ['cross-list', 'sections', 'combine', 'prep', 'gradebook'],
      steps: [
        {
          title: 'Pick your "Parent" course and note its Course ID',
          path: 'Parent Course URL → /courses/12345',
          detail: 'Open the section you want to keep as your main hub and copy the 4- or 5-digit number at the end of its web address.'
        },
        {
          title: 'Open the "Child" section you want to move into it',
          path: 'Child Course → Settings → Sections Tab → Click Section Name',
          detail: 'Always start inside the course that is moving, NOT the parent course.'
        },
        {
          title: 'Cross-list using the Parent Course ID',
          path: 'Right Sidebar → Cross-List this Section → Enter Parent Course ID → Cross-List',
          detail: 'Verify the exact parent course title before clicking confirm. Repeat for each additional section.'
        },
        {
          title: 'Filter by Section in Gradebook & Assign-To',
          path: 'Grades → View → Filters → Sections',
          detail: 'You can still set different due dates per period using "+ Add" at the bottom of any assignment.'
        }
      ],
      proTip: 'Cross-list BEFORE publishing assignments or collecting student work. Once sections are merged, you can still message or grade one period at a time.',
      gotcha: 'Cross-listing a course that already has student submissions hides those submissions in the old shell. If students already submitted work, book a 5-minute check with Mrs. Bohannon first!'
    },
    {
      id: 'mastery-paths-modules',
      title: 'Mastery Paths & Clean Weekly Modules',
      category: 'Canvas LMS',
      accent: 'navy',
      time: '5 min',
      difficulty: 'Intermediate',
      requestType: '15-Min Canvas Walkthrough',
      why: 'Automatically routes students to extension challenges or quick review videos based on a 5-question checkpoint quiz.',
      tags: ['modules', 'mastery paths', 'differentiation', 'organization'],
      steps: [
        {
          title: 'Organize Modules by Week (Newest at Top)',
          path: 'Modules → + Module → "Week 4: Sept 15–19 — Topic Name"',
          detail: 'Drag the current week to the top each Monday so students never scroll past September to find November.'
        },
        {
          title: 'Use clear Text Headers inside each module',
          path: 'Module + Button → Add: Text Header (e.g., "Monday • Read & Discuss")',
          detail: 'Indent assignments one level under each day’s header for effortless visual scanning.'
        },
        {
          title: 'Enable Mastery Paths on a checkpoint quiz',
          path: 'Quiz → Edit → Mastery Paths Tab',
          detail: 'Assign a targeted review video/practice to the lower score range, standard practice to the middle, and an extension prompt to the top range.'
        },
        {
          title: 'Confirm all branch items are Published',
          path: 'Modules View → Green Checkmarks on Every Branch Item',
          detail: 'Unpublished items stay invisible even when a student qualifies for that path.'
        }
      ],
      proTip: 'Add a subtle emoji anchor to module headers (📖 Read, ✍️ Practice, 🎯 Check-In) — students with executive-functioning needs locate tasks 2x faster.',
      gotcha: 'Do not lock future modules with strict "Prerequisites" unless you also build a fast bypass for absent students returning from illness or athletics.'
    },
    {
      id: 'ctrl-think-prompt-resilience',
      title: 'CTRL + THINK: Making Any Prompt AI-Resilient',
      category: 'AI Literacy (CTRL+THINK)',
      accent: 'gold',
      time: '5 min',
      difficulty: 'Beginner',
      requestType: 'AI Assignment Brainstorm',
      why: 'Shifts assignments from "copy-pasteable summaries" to authentic thinking that students actually enjoy owning.',
      tags: ['ai', 'ctrl+think', 'prompts', 'writing', 'critical thinking', 'resilient'],
      steps: [
        {
          title: 'Run the 30-Second Paste Test',
          path: 'Copy your prompt → Test in an AI chat → Read the generic output',
          detail: 'Notice what an LLM gets right effortlessly (plot summary, generic thesis) and what it misses (your class discussion, local context, personal stakes).'
        },
        {
          title: 'Anchor to Class-Specific Artifacts (Context)',
          path: 'Add 1 required class quote, lab dataset, or peer discussion note',
          detail: 'Require students to cite a specific moment from Tuesday’s seminar, a physical library source, or their own handwritten annotation.'
        },
        {
          title: 'Require Process Evidence, Not Just Final Polish (Think)',
          path: 'Drafting Doc → Version History + 2-Sentence Choice Reflection',
          detail: 'Ask students to highlight one sentence they revised and briefly explain why their version is stronger than a generic first draft.'
        },
        {
          title: 'Set a Clear Traffic-Light AI Boundary',
          path: 'Top of Assignment → Red (No AI) / Yellow (Brainstorm & Cite) / Green (Co-Edit & Document)',
          detail: 'Clear expectations eliminate gray-area shortcuts and reduce awkward academic integrity conversations.'
        }
      ],
      proTip: 'Instead of banning AI everywhere, try one "Critique the Bot" warm-up: paste an AI-generated paragraph with two subtle factual flaws and have students fact-check it with IndyPL sources.',
      gotcha: 'Relying on "AI detector" percentage scores leads to false positives (especially for multilingual writers). Process checkpoints + Google Doc Version History are far more reliable and fair.'
    },
    {
      id: 'holy-cross-ethical-ai-citation',
      title: 'Teaching Holy Cross Ethical AI Citation in 10 Minutes',
      category: 'AI Literacy (CTRL+THINK)',
      accent: 'gold',
      time: '10 min',
      difficulty: 'Beginner',
      requestType: 'AI Assignment Brainstorm',
      why: 'Frames AI honesty around Cathedral’s Holy Cross values of integrity, mind and heart, and transparent scholarship.',
      tags: ['ai', 'citation', 'ethics', 'holy cross', 'mla', 'transparency'],
      steps: [
        {
          title: 'Start with the "Why" (2 min)',
          path: 'Opening Question: "When is help tutoring vs. taking credit for someone else’s voice?"',
          detail: 'Connect academic honesty to Holy Cross character: educating both mind and heart means owning your ideas and giving credit transparently.'
        },
        {
          title: 'Teach the 3-Line AI Disclosure Statement (3 min)',
          path: 'Tool Used • What I Asked • How I Verified & Changed It',
          detail: 'Give students a copy-paste mini-box at the bottom of Yellow/Green assignments whenever AI helped them brainstorm, outline, or quiz themselves.'
        },
        {
          title: 'Show MLA 9 Format for Generative AI (3 min)',
          path: '“Prompt description” prompt. Tool Name, Version, Company, Date, URL.',
          detail: 'Remind students that AI is a tool, never an authoritative source — factual claims must still trace back to a real publication.'
        },
        {
          title: 'Practice with One Fast Scenario (2 min)',
          path: 'Thumb Check → "Outline check? Cited!" vs. "Wrote paragraph 2? Not okay!"',
          detail: 'Run two realistic student scenarios aloud so everyone leaves with concrete boundaries.'
        }
      ],
      proTip: 'Want Mrs. Bohannon to co-lead this 10-minute mini-lesson in your class? Book "MLA/Citation Checkup" or "CTRL + THINK AI Literacy Lab" from the menu below!',
      gotcha: 'Telling students "just cite ChatGPT" without showing them what a transparent 3-line disclosure looks like leads to vague notes like "I used AI for help."'
    },
    {
      id: 'indypl-research-databases',
      title: 'Launch IndyPL Research Databases for Your Class',
      category: 'Library & IndyPL',
      accent: 'emerald',
      time: '4 min',
      difficulty: 'Beginner',
      requestType: 'Library Class Collab',
      why: 'Unlocks Gale In Context, Opposing Viewpoints, JSTOR, and primary sources free through Cathedral’s IndyPL partnership.',
      tags: ['indypl', 'databases', 'gale', 'research', 'citations', 'sources'],
      steps: [
        {
          title: 'Verify Student IndyPL eCard Access',
          path: 'Cathedral Library Portal → IndyPL Student eCard Link',
          detail: 'Students can log in with their IndyPL student card number (or quick-check with Mrs. Bohannon for instant resets before research day).'
        },
        {
          title: 'Pick 2 Best-Fit Databases for Your Unit',
          path: 'IndyPL Research → Gale In Context / Opposing Viewpoints / Biography / World History',
          detail: 'Curating 2 targeted databases beats sending teens to a page with 90 alphabetized links.'
        },
        {
          title: 'Show the 1-Click Citation & Google Drive Export',
          path: 'Inside Any Gale Article → Cite (MLA/APA) + Send to Google Drive',
          detail: 'Students love seeing that articles save straight to Drive with highlights and formatted citations intact.'
        },
        {
          title: 'Drop the Direct Links into Your Canvas Module',
          path: 'Canvas Module → + External URL → "Research Starter Pack"',
          detail: 'Ask Mrs. Bohannon for a custom 1-page unit pathfinder you can embed right in Canvas.'
        }
      ],
      proTip: 'Gale databases include built-in audio read-aloud and instant translation into dozens of languages — a huge win for reading support and World Language classes.',
      gotcha: 'Students often copy the temporary browser address bar URL from a database article (which expires!). Teach them to click the "Get Link / Permalink" button instead.'
    },
    {
      id: 'ssr-book-pull',
      title: '5-Minute Custom SSR Book Pull for Reluctant Readers',
      category: 'Library & IndyPL',
      accent: 'emerald',
      time: '5 min',
      difficulty: 'Beginner',
      requestType: 'Custom Book Pull',
      why: 'Turns "I hate reading" into "Wait, can I check this one out?" with high-interest hooks curated for your exact roster.',
      tags: ['ssr', 'independent reading', 'books', 'reluctant readers', 'book cart'],
      steps: [
        {
          title: 'Send Mrs. Bohannon 3 quick clues',
          path: 'Booking Form → Custom Book Pull → Grade, Vibe, & Class Size',
          detail: 'Share a quick note like "10th grade, loves sports/true crime/short graphic novels, 26 students."'
        },
        {
          title: 'Include a Mix of Formats & Entry Points',
          path: 'Novels in Verse • Graphic Novels • Fast Thrillers • Narrative Nonfiction',
          detail: 'Mrs. Bohannon pulls a balanced rolling cart with 40+ fresh picks so every reader finds a low-friction match.'
        },
        {
          title: 'Run a 7-Minute "First Page Hook" Browse',
          path: 'Spread books face-out on tables → 2-minute silent rotations',
          detail: 'Have students judge covers honestly, read just page 1, and jot down 2 titles that pass the vibe check.'
        },
        {
          title: 'Check Out Right in Your Room or the Library',
          path: 'Quick Roster Scan → Instant Checkout + Optional Sora Audio Pairing',
          detail: 'Pairing a print copy with the IndyPL/Sora audiobook boosts completion rates dramatically for reluctant readers.'
        }
      ],
      proTip: 'Displaying books face-out (covers facing up) instead of spine-out doubles student checkout rates in under five minutes.',
      gotcha: 'Avoid requiring a 300-page minimum for SSR — fast-paced 180-page novels in verse and narrative nonfiction build real reading stamina and confidence.'
    },
    {
      id: 'loaner-ipad-protocol',
      title: 'Loaner iPad Student Checkout Protocol',
      category: 'Classroom Quick Wins',
      accent: 'plum',
      time: '3 min',
      difficulty: 'Beginner',
      requestType: '15-Min Canvas Walkthrough',
      why: 'Gets a dead-battery or forgotten-device student back on task in 90 seconds without derailing your warm-up.',
      tags: ['ipad', 'loaner', 'tech', 'checkout', 'library', 'protocol'],
      steps: [
        {
          title: 'Send Student with a Quick Pass to the Library Desk',
          path: 'Library Circulation Desk → Loaner iPad Station',
          detail: 'Students check out a fully charged loaner iPad by scanning their Cathedral student ID — no teacher paperwork needed.'
        },
        {
          title: 'Use Browser Login Only (Keep Accounts Clean)',
          path: 'Safari → Canvas / Google Drive → Sign Out Before Return',
          detail: 'Remind students to access Canvas and Docs via Safari rather than signing into personal Apple IDs.'
        },
        {
          title: 'Set a 3-Minute End-of-Day Return Reminder',
          path: 'Return to Library Desk Before Dismissal (3:15 PM)',
          detail: 'Loaner iPads are day-use devices so they can recharge overnight for the next morning’s classes.'
        },
        {
          title: 'Need a Testing Day Backup Set?',
          path: 'Email kbohannon@gocathedral.com 24 Hours Ahead',
          detail: 'For major assessment days, let the library know a day early so extra charged loaners are staged and ready.'
        }
      ],
      proTip: 'Keep a 2-slot surge strip labeled "Emergency Charge Corner" near your desk — half of all loaner trips are really just a 10-minute charge need.',
      gotcha: 'Students occasionally stay signed into Google Drive on a shared loaner. A quick 10-second reminder to log out before returning protects their work.'
    },
    {
      id: 'rubric-self-check',
      title: 'Turn a Rubric into a 1-Click Student Self-Check',
      category: 'Classroom Quick Wins',
      accent: 'plum',
      time: '5 min',
      difficulty: 'Beginner',
      requestType: '15-Min Canvas Walkthrough',
      why: 'Students catch missing citations, weak claims, and formatting gaps BEFORE hitting Submit — saving hours of grading.',
      tags: ['rubric', 'self-check', 'metacognition', 'checklist', 'student agency'],
      steps: [
        {
          title: 'Distill your rubric into 5 "Yes / Not Yet" Checks',
          path: 'Top 5 Rubric Rows → Plain-Language Student Questions',
          detail: 'Rewrite dense rubric boxes into crisp checks like "Does every body paragraph include a cited quote?"'
        },
        {
          title: 'Add a 60-Second Self-Check Table to the Top of the Doc',
          path: 'Google Doc → Insert → Checklist (Shift + Cmd + 9) or 2-Column Mini-Table',
          detail: 'Place the checklist at the very top of your Google LTI template so students tick each box before turning in.'
        },
        {
          title: 'Optional: Make It a 2-Point Canvas Reflection Prompt',
          path: 'Canvas Assignment → Submission Comments → "Which box was hardest?"',
          detail: 'Students paste one quick sentence in Canvas comments naming the rubric row they want you to look at closely.'
        },
        {
          title: 'Grade Directly to Their Highlighted Question',
          path: 'SpeedGrader → Answer Their Self-Check First',
          detail: 'Feedback becomes a focused 2-way conversation instead of marking every comma.'
        }
      ],
      proTip: 'Have students highlight their thesis in yellow and evidence in green right inside their Google Doc before submitting — missing pieces jump off the page for both of you.',
      gotcha: 'Handing out a 25-box dense rubric table overwhelms high schoolers. Keep the pre-submission self-check to 5 high-impact items max.'
    }
  ],

  menuTiers: [
    {
      id: 'appetizers',
      title: 'Appetizers',
      timeLabel: '10–15 Min',
      subtitle: 'Light, zero-prep classroom sparks that fit seamlessly into any existing lesson.',
      items: [
        {
          id: 'menu-booktalks',
          name: 'Speed Booktalks',
          duration: '10–15 min',
          tag: 'High-Engagement Hook',
          requestType: 'Library Class Collab',
          description: 'Mrs. Bohannon visits your room (or hosts in the library) with 6–8 irresistible 60-second pitches matched to your unit or SSR.'
        },
        {
          id: 'menu-indypl-kickoff',
          name: 'IndyPL Database Kickoff',
          duration: '12–15 min',
          tag: 'Instant Research Confidence',
          requestType: 'Library Class Collab',
          description: 'Quick live launch into 2 hand-picked IndyPL databases with 1-click citations and Google Drive export — zero Google-rabbit-hole frustration.'
        },
        {
          id: 'menu-mla-checkup',
          name: 'MLA / Citation Checkup',
          duration: '10–15 min',
          tag: 'Works Cited Clinic',
          requestType: 'Library Class Collab',
          description: 'Fast, friendly tune-up on MLA/APA formatting, in-text citations, and transparent Holy Cross AI disclosures right before a paper is due.'
        },
        {
          id: 'menu-book-tasting',
          name: 'Dewey’s Book Tasting',
          duration: '15 min',
          tag: 'Café-Style Browse',
          requestType: 'Library Class Collab',
          description: 'Students rotate through curated genre or theme "tables" with tasting menus, sampling opening pages to pick their next read.'
        }
      ]
    },
    {
      id: 'mains',
      title: 'Main Courses',
      timeLabel: '1–2 Class Periods',
      subtitle: 'Co-designed, co-taught experiences where Mrs. Bohannon shares the instructional heavy lifting.',
      items: [
        {
          id: 'menu-research-unit',
          name: 'Co-Taught Research Unit',
          duration: '1–2 periods',
          tag: 'Custom Pathfinder Included',
          requestType: 'Library Class Collab',
          description: 'From narrowing a research question to evaluating peer-reviewed sources — complete with a custom Canvas module page and 1-on-1 student conferencing.'
        },
        {
          id: 'menu-ctrl-think-lab',
          name: 'CTRL + THINK AI Literacy Lab',
          duration: '1 period',
          tag: 'Holy Cross Ethical AI',
          requestType: 'AI Assignment Brainstorm',
          description: 'Interactive workshop where students test AI strengths & blind spots, practice lateral verification, and learn ethical AI citation.'
        },
        {
          id: 'menu-primary-source',
          name: 'Primary Source & Fact-Checking Workshop',
          duration: '1 period',
          tag: 'Lateral Reading Skills',
          requestType: 'Library Class Collab',
          description: 'Students sharpen real-world media literacy using SIFT / lateral reading and authentic IndyPL primary source archives.'
        },
        {
          id: 'menu-book-cart',
          name: 'Curated Book Cart for Your Unit',
          duration: 'Delivered to Room',
          tag: 'Print + Digital Pairing',
          requestType: 'Custom Book Pull',
          description: 'A rolling cart of 30–50 hand-picked print titles, visual anchors, and Sora digital pairings tailored to your syllabus and delivered right to your door.'
        }
      ]
    },
    {
      id: 'specials',
      title: 'Specials & Campus Joy',
      timeLabel: 'Seasonal & Flexible',
      subtitle: 'Community builders and creative tie-ins that make reading and learning visible across Cathedral.',
      items: [
        {
          id: 'menu-books-bagels',
          name: 'Books & Bagels Host',
          duration: 'Morning / Club Block',
          tag: 'Community Favorite',
          requestType: 'Library Class Collab',
          description: 'Partner to host a cozy morning Books & Bagels gathering for your classes, advisory, or student club with fresh recs and warm hospitality.'
        },
        {
          id: 'menu-mini-keychains',
          name: 'Mini Book Keychains Makerspace',
          duration: '1 period or Drop-In',
          tag: 'Hands-On Celebration',
          requestType: 'Library Class Collab',
          description: 'Celebrate finishing a class novel or independent reading challenge by crafting miniature book cover keychains in the library makerspace.'
        },
        {
          id: 'menu-custom-display',
          name: 'Custom Display Tie-In (Grammys, Retellings, Heritage Months)',
          duration: 'All Month Feature',
          tag: 'Cross-Department Spotlight',
          requestType: 'Custom Book Pull',
          description: 'Spotlight your department’s upcoming theme — Grammy lyrics, classic retellings, Hispanic/Black/AAPI Heritage Months, or science breakthroughs — in a front-window library showcase.'
        }
      ]
    }
  ]
};
