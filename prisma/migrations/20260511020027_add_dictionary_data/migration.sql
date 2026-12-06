-- CreateTable
CREATE TABLE "DictionaryEntry" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "kanji" TEXT,
    "kana" TEXT,
    "romaji" TEXT,
    "english" TEXT NOT NULL,
    "partOfSpeech" TEXT,
    "tags" TEXT NOT NULL DEFAULT '[]',
    "common" BOOLEAN NOT NULL DEFAULT false,
    "jlptLevel" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "KanjiEntry" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "kanji" TEXT NOT NULL,
    "onyomi" TEXT,
    "kunyomi" TEXT,
    "meanings" TEXT NOT NULL,
    "strokeCount" INTEGER,
    "jlptLevel" TEXT,
    "grade" INTEGER,
    "frequency" INTEGER,
    "radical" TEXT,
    "radicalNumber" INTEGER,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "ExampleSentence" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "japanese" TEXT NOT NULL,
    "english" TEXT,
    "audioUrl" TEXT,
    "tags" TEXT NOT NULL DEFAULT '[]',
    "difficulty" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateIndex
CREATE INDEX "DictionaryEntry_kanji_idx" ON "DictionaryEntry"("kanji");

-- CreateIndex
CREATE INDEX "DictionaryEntry_kana_idx" ON "DictionaryEntry"("kana");

-- CreateIndex
CREATE INDEX "DictionaryEntry_english_idx" ON "DictionaryEntry"("english");

-- CreateIndex
CREATE INDEX "DictionaryEntry_jlptLevel_idx" ON "DictionaryEntry"("jlptLevel");

-- CreateIndex
CREATE UNIQUE INDEX "KanjiEntry_kanji_key" ON "KanjiEntry"("kanji");

-- CreateIndex
CREATE INDEX "KanjiEntry_kanji_idx" ON "KanjiEntry"("kanji");

-- CreateIndex
CREATE INDEX "KanjiEntry_jlptLevel_idx" ON "KanjiEntry"("jlptLevel");

-- CreateIndex
CREATE INDEX "KanjiEntry_grade_idx" ON "KanjiEntry"("grade");

-- CreateIndex
CREATE INDEX "KanjiEntry_frequency_idx" ON "KanjiEntry"("frequency");

-- CreateIndex
CREATE INDEX "ExampleSentence_japanese_idx" ON "ExampleSentence"("japanese");

-- CreateIndex
CREATE INDEX "ExampleSentence_english_idx" ON "ExampleSentence"("english");

-- CreateIndex
CREATE INDEX "ExampleSentence_difficulty_idx" ON "ExampleSentence"("difficulty");
