-- CreateTable
CREATE TABLE "Card" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "type" TEXT NOT NULL DEFAULT 'VOCAB',
    "front" TEXT NOT NULL,
    "back" TEXT NOT NULL,
    "reading" TEXT,
    "english" TEXT,
    "example" TEXT,
    "businessContext" TEXT,
    "tags" TEXT NOT NULL DEFAULT '[]',
    "level" TEXT NOT NULL DEFAULT 'N3',
    "phase" TEXT NOT NULL DEFAULT 'JLPT_N3_VOCAB',
    "difficulty" TEXT NOT NULL DEFAULT 'N3_MID',
    "perspective" TEXT NOT NULL DEFAULT 'NEUTRAL',
    "plainForm" TEXT,
    "sonkeigo" TEXT,
    "kenjougo" TEXT,
    "teineigo" TEXT,
    "correctCount" INTEGER NOT NULL DEFAULT 0,
    "wrongCount" INTEGER NOT NULL DEFAULT 0,
    "averageResponseMs" INTEGER NOT NULL DEFAULT 0,
    "mastery" REAL NOT NULL DEFAULT 0,
    "easeFactor" REAL NOT NULL DEFAULT 2.5,
    "intervalDays" INTEGER NOT NULL DEFAULT 0,
    "nextReviewAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "KanaItem" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "script" TEXT NOT NULL,
    "kana" TEXT NOT NULL,
    "romaji" TEXT NOT NULL,
    "exampleWord" TEXT,
    "exampleReading" TEXT,
    "exampleEnglish" TEXT,
    "groupName" TEXT NOT NULL DEFAULT '',
    "correctCount" INTEGER NOT NULL DEFAULT 0,
    "wrongCount" INTEGER NOT NULL DEFAULT 0,
    "averageResponseMs" INTEGER NOT NULL DEFAULT 0,
    "mastery" REAL NOT NULL DEFAULT 0,
    "nextReviewAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "ParticleDrill" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "sentence" TEXT NOT NULL,
    "blankedSentence" TEXT NOT NULL,
    "correctParticle" TEXT NOT NULL,
    "explanation" TEXT NOT NULL,
    "englishTrap" TEXT,
    "difficulty" TEXT NOT NULL DEFAULT 'N5_MID',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "BeginnerDialogue" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "title" TEXT NOT NULL,
    "japanese" TEXT NOT NULL,
    "english" TEXT NOT NULL,
    "situation" TEXT NOT NULL,
    "difficulty" TEXT NOT NULL DEFAULT 'A1',
    "audioPath" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "OutputTemplate" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "phase" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "situation" TEXT NOT NULL,
    "targetPattern" TEXT NOT NULL,
    "exampleJapanese" TEXT NOT NULL,
    "exampleEnglish" TEXT NOT NULL,
    "difficulty" TEXT NOT NULL DEFAULT 'N5_MID',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "Passage" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "title" TEXT NOT NULL,
    "bodyJa" TEXT NOT NULL,
    "bodyEn" TEXT,
    "level" TEXT NOT NULL DEFAULT 'N3_MID',
    "skill" TEXT NOT NULL DEFAULT 'READING'
);

-- CreateTable
CREATE TABLE "AudioPrompt" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "title" TEXT NOT NULL,
    "transcriptJa" TEXT NOT NULL,
    "scenario" TEXT,
    "durationSec" INTEGER,
    "partKind" TEXT NOT NULL DEFAULT 'BJT_LISTENING'
);

-- CreateTable
CREATE TABLE "ChartPrompt" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "title" TEXT NOT NULL,
    "descriptionJa" TEXT NOT NULL,
    "axisLabelsJa" TEXT,
    "scenario" TEXT,
    "skill" TEXT NOT NULL DEFAULT 'CHART_INTERPRETATION'
);

-- CreateTable
CREATE TABLE "WrittenResponse" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "scenarioJa" TEXT NOT NULL,
    "scenarioEn" TEXT,
    "modelAnswerJa" TEXT NOT NULL,
    "hints" TEXT,
    "difficulty" TEXT NOT NULL DEFAULT 'N5_MID',
    "skill" TEXT NOT NULL DEFAULT 'BUSINESS_RESPONSE',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "ShadowingLine" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "japanese" TEXT NOT NULL,
    "romaji" TEXT,
    "english" TEXT,
    "chunkMarkers" TEXT,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "audioPromptId" TEXT,
    CONSTRAINT "ShadowingLine_audioPromptId_fkey" FOREIGN KEY ("audioPromptId") REFERENCES "AudioPrompt" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Question" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "passageId" TEXT,
    "audioPromptId" TEXT,
    "chartPromptId" TEXT,
    "promptJa" TEXT NOT NULL,
    "choicesJa" TEXT NOT NULL,
    "correctIndex" INTEGER NOT NULL,
    "explanation" TEXT,
    "skill" TEXT,
    CONSTRAINT "Question_passageId_fkey" FOREIGN KEY ("passageId") REFERENCES "Passage" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "Question_audioPromptId_fkey" FOREIGN KEY ("audioPromptId") REFERENCES "AudioPrompt" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "Question_chartPromptId_fkey" FOREIGN KEY ("chartPromptId") REFERENCES "ChartPrompt" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Review" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "cardId" TEXT NOT NULL,
    "correct" BOOLEAN NOT NULL,
    "responseMs" INTEGER NOT NULL,
    "mode" TEXT NOT NULL DEFAULT 'REVIEW',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Review_cardId_fkey" FOREIGN KEY ("cardId") REFERENCES "Card" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Mistake" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "cardId" TEXT NOT NULL,
    "mistakeType" TEXT NOT NULL,
    "note" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Mistake_cardId_fkey" FOREIGN KEY ("cardId") REFERENCES "Card" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "StudySession" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "mode" TEXT NOT NULL DEFAULT 'REVIEW',
    "category" TEXT NOT NULL DEFAULT 'General',
    "startedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "endedAt" DATETIME,
    "totalQuestions" INTEGER NOT NULL DEFAULT 0,
    "correctQuestions" INTEGER NOT NULL DEFAULT 0,
    "averageResponseMs" INTEGER NOT NULL DEFAULT 0,
    "notes" TEXT
);

-- CreateTable
CREATE TABLE "TimerBlock" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "category" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'BACKLOG',
    "minutesPlanned" INTEGER NOT NULL DEFAULT 25,
    "minutesDone" INTEGER NOT NULL DEFAULT 0,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "PhaseProgress" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "phase" TEXT NOT NULL,
    "readinessScore" REAL NOT NULL DEFAULT 0,
    "hoursLogged" REAL NOT NULL DEFAULT 0,
    "unlocked" BOOLEAN NOT NULL DEFAULT true,
    "completedAt" DATETIME,
    "updatedAt" DATETIME NOT NULL
);

-- CreateIndex
CREATE INDEX "Card_phase_idx" ON "Card"("phase");

-- CreateIndex
CREATE INDEX "Card_type_idx" ON "Card"("type");

-- CreateIndex
CREATE INDEX "Card_level_idx" ON "Card"("level");

-- CreateIndex
CREATE INDEX "KanaItem_script_idx" ON "KanaItem"("script");

-- CreateIndex
CREATE INDEX "KanaItem_groupName_idx" ON "KanaItem"("groupName");

-- CreateIndex
CREATE INDEX "ParticleDrill_difficulty_idx" ON "ParticleDrill"("difficulty");

-- CreateIndex
CREATE INDEX "OutputTemplate_phase_idx" ON "OutputTemplate"("phase");

-- CreateIndex
CREATE INDEX "Passage_level_idx" ON "Passage"("level");

-- CreateIndex
CREATE INDEX "AudioPrompt_partKind_idx" ON "AudioPrompt"("partKind");

-- CreateIndex
CREATE INDEX "ShadowingLine_audioPromptId_idx" ON "ShadowingLine"("audioPromptId");

-- CreateIndex
CREATE INDEX "Question_passageId_idx" ON "Question"("passageId");

-- CreateIndex
CREATE INDEX "Question_audioPromptId_idx" ON "Question"("audioPromptId");

-- CreateIndex
CREATE INDEX "Question_chartPromptId_idx" ON "Question"("chartPromptId");

-- CreateIndex
CREATE INDEX "Review_cardId_idx" ON "Review"("cardId");

-- CreateIndex
CREATE INDEX "Review_mode_idx" ON "Review"("mode");

-- CreateIndex
CREATE INDEX "Mistake_cardId_idx" ON "Mistake"("cardId");

-- CreateIndex
CREATE INDEX "StudySession_mode_idx" ON "StudySession"("mode");

-- CreateIndex
CREATE INDEX "TimerBlock_status_idx" ON "TimerBlock"("status");

-- CreateIndex
CREATE UNIQUE INDEX "PhaseProgress_phase_key" ON "PhaseProgress"("phase");
