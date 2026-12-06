"use client";

import { useState } from "react";
import { toRomaji } from "wanakana";
import { Furigana } from "@/components/Furigana";

type SearchResult = {
  id: string;
  kanji?: string;
  kana?: string;
  english?: string;
  onyomi?: string;
  kunyomi?: string;
  meanings?: string;
  japanese?: string;
  partOfSpeech?: string;
  strokeCount?: number;
  grade?: number;
  frequency?: number;
};

export default function DictionaryPage() {
  const [activeTab, setActiveTab] = useState<'dictionary' | 'kanji' | 'sentences'>('dictionary');
  const [searchQuery, setSearchQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      setResults([]);
      return;
    }

    setLoading(true);
    try {
      const endpoint =
        activeTab === 'dictionary'
          ? '/api/dictionary/search'
          : activeTab === 'kanji'
          ? '/api/kanji/search'
          : '/api/sentences/search';

      const response = await fetch(`${endpoint}?q=${encodeURIComponent(searchQuery)}`);
      const data = await response.json();
      setResults(data.results || []);
    } catch (error) {
      console.error('Search error:', error);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="h-8 w-1 rounded-full bg-[#c84a3e]" />
          <div>
            <h1 className="text-display text-[#f5f0e6]">Dictionary & Reference</h1>
            <p className="text-xs text-[#5a5650] tracking-wider">
              <Furigana ja="辞書・参考資料" reading="じしょ さんこう しりょう" rubyClass="text-[8px] text-[#5a5650]/60" />
            </p>
          </div>
        </div>
        <p className="mt-2 text-sm text-[#9e9a90]">
          Search Japanese dictionary, kanji database, and example sentences. Data from JMdict, KANJIDIC, and Tatoeba.
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-2 border-b border-[#2d2a26]">
        <button
          onClick={() => {
            setActiveTab('dictionary');
            setResults([]);
            setSearchQuery('');
          }}
          className={`px-4 py-2 text-sm font-medium transition-colors ${
            activeTab === 'dictionary'
              ? 'text-[#c84a3e] border-b-2 border-[#c84a3e]'
              : 'text-[#5a5650] hover:text-[#9e9a90]'
          }`}
        >
          Dictionary <Furigana ja="辞書" reading="じしょ" rubyClass="text-[8px] text-[#5a5650]/60" />
        </button>
        <button
          onClick={() => {
            setActiveTab('kanji');
            setResults([]);
            setSearchQuery('');
          }}
          className={`px-4 py-2 text-sm font-medium transition-colors ${
            activeTab === 'kanji'
              ? 'text-[#c84a3e] border-b-2 border-[#c84a3e]'
              : 'text-[#5a5650] hover:text-[#9e9a90]'
          }`}
        >
          Kanji <Furigana ja="漢字" reading="かんじ" rubyClass="text-[8px] text-[#5a5650]/60" />
        </button>
        <button
          onClick={() => {
            setActiveTab('sentences');
            setResults([]);
            setSearchQuery('');
          }}
          className={`px-4 py-2 text-sm font-medium transition-colors ${
            activeTab === 'sentences'
              ? 'text-[#c84a3e] border-b-2 border-[#c84a3e]'
              : 'text-[#5a5650] hover:text-[#9e9a90]'
          }`}
        >
          Examples <Furigana ja="例文" reading="れいぶん" rubyClass="text-[8px] text-[#5a5650]/60" />
        </button>
      </div>

      {/* Search Input */}
      <div className="flex gap-3">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder={
            activeTab === 'dictionary'
              ? 'Search Japanese, kana, or English...'
              : activeTab === 'kanji'
              ? 'Search kanji...'
              : 'Search sentences...'
          }
          className="flex-1 rounded-xl border border-[#2d2a26] bg-[#161513] px-4 py-3 text-sm text-[#f5f0e6] placeholder-[#5a5650] focus:border-[#c84a3e] focus:outline-none transition-colors"
        />
        <button
          onClick={handleSearch}
          disabled={loading}
          className="rounded-xl bg-[#c84a3e] px-6 py-3 text-sm font-medium text-white hover:bg-[#b03a2e] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? 'Searching...' : 'Search'}
        </button>
      </div>

      {/* Results */}
      {results.length > 0 && (
        <div className="space-y-3">
          <p className="text-xs text-[#5a5650]">{results.length} results found</p>
          <div className="space-y-3">
            {results.map((result) => (
              <div
                key={result.id}
                className="rounded-xl border border-[#2d2a26] bg-[#161513] p-4 hover:border-[#3a3632] transition-colors"
              >
                {activeTab === 'dictionary' && (
                  <div className="space-y-2">
                    {result.kanji && result.kana && (
                      <div className="text-center">
                        <p className="text-[10px] text-[#c9a96e] mb-1">{toRomaji(result.kana)}</p>
                        <p className="text-[10px] text-[#6b8e5a] mb-2">{result.kana}</p>
                        <p className="text-2xl font-semibold text-[#f5f0e6]">{result.kanji}</p>
                      </div>
                    )}
                    {result.kanji && !result.kana && (
                      <p className="text-2xl font-semibold text-[#f5f0e6]">{result.kanji}</p>
                    )}
                    {!result.kanji && result.kana && (
                      <div className="text-center">
                        <p className="text-[10px] text-[#c9a96e] mb-1">{toRomaji(result.kana)}</p>
                        <p className="text-lg text-[#c9a96e]">{result.kana}</p>
                      </div>
                    )}
                    {result.english && (
                      <p className="text-sm text-[#9e9a90]">{result.english}</p>
                    )}
                    {result.partOfSpeech && (
                      <p className="text-[10px] text-[#5a5650]">{result.partOfSpeech}</p>
                    )}
                  </div>
                )}

                {activeTab === 'kanji' && (
                  <div className="space-y-2">
                    <div className="flex items-center gap-4">
                      <p className="text-4xl font-bold text-[#f5f0e6]">{result.kanji}</p>
                      <div className="space-y-1">
                        {result.onyomi && (
                          <>
                            <p className="text-[10px] text-[#c9a96e]">{toRomaji(result.onyomi)}</p>
                            <p className="text-sm text-[#c9a96e]">ON: {result.onyomi}</p>
                          </>
                        )}
                        {result.kunyomi && (
                          <>
                            <p className="text-[10px] text-[#c9a96e]">{toRomaji(result.kunyomi)}</p>
                            <p className="text-sm text-[#c9a96e]">KUN: {result.kunyomi}</p>
                          </>
                        )}
                      </div>
                    </div>
                    {result.meanings && (
                      <p className="text-sm text-[#9e9a90]">{result.meanings}</p>
                    )}
                    <div className="flex gap-4 text-[10px] text-[#5a5650]">
                      {result.strokeCount && <span>Strokes: {result.strokeCount}</span>}
                      {result.grade && <span>Grade: {result.grade}</span>}
                      {result.frequency && <span>Freq: {result.frequency}</span>}
                    </div>
                  </div>
                )}

                {activeTab === 'sentences' && (
                  <div className="space-y-2">
                    <p className="text-[10px] text-[#c9a96e]">{toRomaji(result.japanese)}</p>
                    <p className="text-base text-[#f5f0e6]">{result.japanese}</p>
                    {result.english && (
                      <p className="text-sm text-[#9e9a90]">{result.english}</p>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {results.length === 0 && searchQuery && !loading && (
        <div className="rounded-xl border border-[#2d2a26] bg-[#161513] p-8 text-center">
          <p className="text-sm text-[#5a5650]">No results found for &ldquo;{searchQuery}&rdquo;</p>
          <p className="text-xs text-[#5a5650] mt-2">
            Try searching in Japanese or English
          </p>
        </div>
      )}

      {/* Quick Examples */}
      {!searchQuery && results.length === 0 && (
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[#5a5650] mb-3">
            Quick Examples
          </p>
          <div className="grid gap-2 md:grid-cols-3">
            {activeTab === 'dictionary' && (
              <>
                {['会社', '仕事', '電話'].map((term) => (
                  <button
                    key={term}
                    onClick={() => {
                      setSearchQuery(term);
                      handleSearch();
                    }}
                    className="rounded-lg border border-[#2d2a26] bg-[#161513] px-4 py-2 text-sm text-[#9e9a90] hover:border-[#3a3632] transition-colors"
                  >
                    {term}
                  </button>
                ))}
              </>
            )}
            {activeTab === 'kanji' && (
              <>
                {['日', '本', '人'].map((term) => (
                  <button
                    key={term}
                    onClick={() => {
                      setSearchQuery(term);
                      handleSearch();
                    }}
                    className="rounded-lg border border-[#2d2a26] bg-[#161513] px-4 py-2 text-sm text-[#9e9a90] hover:border-[#3a3632] transition-colors"
                  >
                    {term}
                  </button>
                ))}
              </>
            )}
            {activeTab === 'sentences' && (
              <>
                {['おはよう', 'こんにちは', 'すみません'].map((term) => (
                  <button
                    key={term}
                    onClick={() => {
                      setSearchQuery(term);
                      handleSearch();
                    }}
                    className="rounded-lg border border-[#2d2a26] bg-[#161513] px-4 py-2 text-sm text-[#9e9a90] hover:border-[#3a3632] transition-colors"
                  >
                    {term}
                  </button>
                ))}
              </>
            )}
          </div>
        </div>
      )}

      {/* Data Sources Info */}
      <div className="rounded-2xl border border-[#2d2a26] bg-[#201e1b] p-5">
        <h3 className="text-sm font-semibold text-[#f5f0e6] mb-2">Data Sources</h3>
        <ul className="space-y-2 text-xs text-[#9e9a90]">
          <li>• <strong>JMdict</strong>: Japanese-Multilingual Dictionary by EDRDG</li>
          <li>• <strong>KANJIDIC2</strong>: Kanji database by EDRDG</li>
          <li>• <strong>Tatoeba</strong>: Example sentence corpus (CC BY 2.0 FR)</li>
        </ul>
      </div>
    </div>
  );
}
