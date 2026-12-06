-- CreateTable
CREATE TABLE "GrammarLesson" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "level" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "pattern" TEXT NOT NULL,
    "english" TEXT NOT NULL,
    "explanation" TEXT NOT NULL,
    "examples" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "ReadingLesson" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "title" TEXT NOT NULL,
    "titleEn" TEXT NOT NULL,
    "level" TEXT NOT NULL,
    "bodyJa" TEXT NOT NULL,
    "bodyEn" TEXT NOT NULL,
    "questions" TEXT NOT NULL,
    "vocabHints" TEXT NOT NULL DEFAULT '[]',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "ListeningLesson" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "title" TEXT NOT NULL,
    "scenario" TEXT NOT NULL,
    "level" TEXT NOT NULL,
    "partKind" TEXT NOT NULL,
    "transcriptJa" TEXT NOT NULL,
    "transcriptEn" TEXT NOT NULL,
    "durationSec" INTEGER NOT NULL DEFAULT 60,
    "audioPath" TEXT,
    "questions" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "ChartLesson" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "title" TEXT NOT NULL,
    "titleEn" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "scenario" TEXT NOT NULL,
    "chartType" TEXT NOT NULL,
    "xLabel" TEXT,
    "yLabel" TEXT,
    "unit" TEXT,
    "dataJson" TEXT NOT NULL,
    "questions" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "KeigoLesson" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "plain" TEXT NOT NULL,
    "reading" TEXT NOT NULL,
    "teineigo" TEXT NOT NULL,
    "sonkeigo" TEXT NOT NULL,
    "kenjougo" TEXT NOT NULL,
    "english" TEXT NOT NULL,
    "example" TEXT,
    "exampleEn" TEXT,
    "category" TEXT NOT NULL DEFAULT 'regular',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "BusinessSubmission" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "scenarioId" TEXT NOT NULL,
    "responseJa" TEXT NOT NULL,
    "scoreSelf" INTEGER,
    "feedback" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "PitchOutput" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "inputEn" TEXT NOT NULL,
    "naturalJa" TEXT NOT NULL,
    "businessJa" TEXT,
    "keigoJa" TEXT,
    "thirtySecJa" TEXT,
    "vocab" TEXT NOT NULL DEFAULT '[]',
    "shadowing" TEXT NOT NULL DEFAULT '[]',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_ParticleDrill" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "sentence" TEXT NOT NULL,
    "blankedSentence" TEXT NOT NULL,
    "correctParticle" TEXT NOT NULL,
    "explanation" TEXT NOT NULL,
    "englishTrap" TEXT,
    "difficulty" TEXT NOT NULL DEFAULT 'N5_MID',
    "options" TEXT NOT NULL DEFAULT '[]',
    "english" TEXT,
    "category" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO "new_ParticleDrill" ("blankedSentence", "correctParticle", "createdAt", "difficulty", "englishTrap", "explanation", "id", "sentence") SELECT "blankedSentence", "correctParticle", "createdAt", "difficulty", "englishTrap", "explanation", "id", "sentence" FROM "ParticleDrill";
DROP TABLE "ParticleDrill";
ALTER TABLE "new_ParticleDrill" RENAME TO "ParticleDrill";
CREATE INDEX "ParticleDrill_difficulty_idx" ON "ParticleDrill"("difficulty");
CREATE INDEX "ParticleDrill_category_idx" ON "ParticleDrill"("category");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE INDEX "GrammarLesson_level_idx" ON "GrammarLesson"("level");

-- CreateIndex
CREATE INDEX "GrammarLesson_category_idx" ON "GrammarLesson"("category");

-- CreateIndex
CREATE INDEX "ReadingLesson_level_idx" ON "ReadingLesson"("level");

-- CreateIndex
CREATE INDEX "ListeningLesson_level_idx" ON "ListeningLesson"("level");

-- CreateIndex
CREATE INDEX "ListeningLesson_partKind_idx" ON "ListeningLesson"("partKind");

-- CreateIndex
CREATE UNIQUE INDEX "KeigoLesson_plain_key" ON "KeigoLesson"("plain");

-- CreateIndex
CREATE INDEX "KeigoLesson_category_idx" ON "KeigoLesson"("category");

-- CreateIndex
CREATE INDEX "BusinessSubmission_scenarioId_idx" ON "BusinessSubmission"("scenarioId");
