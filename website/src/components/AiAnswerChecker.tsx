import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Eye,
  EyeOff,
  Trash2,
  Upload,
  Image as ImageIcon,
  ScanSearch,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Loader2,
  KeyRound,
  Sparkles,
} from 'lucide-react';
import { LAB_BY_ID, LAB_SHEETS } from '../data/labs';
import { QUESTION_BY_ID, QUIZ_QUESTIONS, getQuestionsByLab } from '../data/questions';
import { loadGroqApiKey, saveGroqApiKey } from '../utils/webStorage';
import { MathText } from './MathText';

interface AiAnswerCheckerProps {
  preselectedQuestionId: string | null;
}

interface VerificationStepItem {
  step: string;
  status: 'valid' | 'error' | 'note';
  feedback: string;
}

interface CheckerResult {
  verdict: 'Correct' | 'Partially Correct' | 'Incorrect';
  summary: string;
  transcription: string[];
  verificationSteps: VerificationStepItem[];
  correctedDerivation: string[];
  finalAnswer: string;
}

function extractJsonObject(raw: string): CheckerResult | null {
  const cleaned = raw
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();

  const tryParse = (s: string): CheckerResult | null => {
    try {
      const obj = JSON.parse(s) as Partial<CheckerResult>;
      if (!obj || typeof obj !== 'object') return null;
      const verdictRaw = String(obj.verdict ?? 'Partially Correct');
      const verdict: CheckerResult['verdict'] =
        verdictRaw === 'Correct'
          ? 'Correct'
          : verdictRaw === 'Incorrect'
            ? 'Incorrect'
            : 'Partially Correct';

      return {
        verdict,
        summary: String(obj.summary ?? ''),
        transcription: Array.isArray(obj.transcription)
          ? obj.transcription.map(String)
          : [],
        verificationSteps: Array.isArray(obj.verificationSteps)
          ? obj.verificationSteps.map((v) => ({
              step: String(v?.step ?? ''),
              status:
                v?.status === 'valid' || v?.status === 'error'
                  ? v.status
                  : 'note',
              feedback: String(v?.feedback ?? ''),
            }))
          : [],
        correctedDerivation: Array.isArray(obj.correctedDerivation)
          ? obj.correctedDerivation.map(String)
          : [],
        finalAnswer: String(obj.finalAnswer ?? ''),
      };
    } catch {
      return null;
    }
  };

  const direct = tryParse(cleaned);
  if (direct) return direct;

  const firstBrace = cleaned.indexOf('{');
  const lastBrace = cleaned.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    return tryParse(cleaned.slice(firstBrace, lastBrace + 1));
  }
  return null;
}

export const AiAnswerChecker: React.FC<AiAnswerCheckerProps> = ({
  preselectedQuestionId,
}) => {
  const [apiKey, setApiKey] = useState<string>(() => loadGroqApiKey());
  const [showKey, setShowKey] = useState(false);

  const [sourceMode, setSourceMode] = useState<'bank' | 'custom'>('bank');
  const [filterLabId, setFilterLabId] = useState<string>('all');
  const [selectedQuestionId, setSelectedQuestionId] = useState<string>(
    QUIZ_QUESTIONS[0].id,
  );
  const [customProblem, setCustomProblem] = useState<string>('');
  const [showOfficialRef, setShowOfficialRef] = useState(false);

  const [imageDataUrl, setImageDataUrl] = useState<string>('');
  const [imageName, setImageName] = useState<string>('');
  const [imageSizeLabel, setImageSizeLabel] = useState<string>('');
  const [isDragging, setIsDragging] = useState(false);

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<CheckerResult | null>(null);
  const [rawFallback, setRawFallback] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (preselectedQuestionId && QUESTION_BY_ID[preselectedQuestionId]) {
      setSourceMode('bank');
      setFilterLabId(QUESTION_BY_ID[preselectedQuestionId].labId);
      setSelectedQuestionId(preselectedQuestionId);
      setResult(null);
      setRawFallback(null);
    }
  }, [preselectedQuestionId]);

  const filteredQuestions = useMemo(() => {
    if (filterLabId === 'all') return QUIZ_QUESTIONS;
    return getQuestionsByLab(filterLabId);
  }, [filterLabId]);

  const selectedQuestion = QUESTION_BY_ID[selectedQuestionId] ?? filteredQuestions[0];

  const handleApiKeyChange = (val: string) => {
    setApiKey(val);
    saveGroqApiKey(val);
  };

  const handleClearKey = () => {
    setApiKey('');
    saveGroqApiKey('');
  };

  const handleFileSelected = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErrorMsg('Please upload a PNG, JPEG, or WEBP image file.');
      return;
    }
    setErrorMsg(null);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageDataUrl(reader.result);
        setImageName(file.name);
        setImageSizeLabel(`${(file.size / 1024).toFixed(1)} KB`);
        setResult(null);
        setRawFallback(null);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyze = async () => {
    setErrorMsg(null);
    setResult(null);
    setRawFallback(null);

    const trimmedKey = apiKey.trim();
    if (!trimmedKey) {
      setErrorMsg('Please paste your Groq API Key first.');
      return;
    }
    if (!imageDataUrl) {
      setErrorMsg('Please upload or drop an image of your solution first.');
      return;
    }

    const questionText =
      sourceMode === 'bank' ? selectedQuestion.prompt : customProblem.trim();
    if (!questionText) {
      setErrorMsg('Please select a Maths Lab question or enter a custom problem.');
      return;
    }

    const referenceContext =
      sourceMode === 'bank'
        ? `\nOfficial Reference Final Answer: ${selectedQuestion.correctAnswer}\nOfficial Step-by-Step Solution:\n${selectedQuestion.solutionSteps
            .map((s, i) => `${i + 1}. ${s}`)
            .join('\n')}`
        : '\n(No pre-stored reference solution; verify mathematical correctness rigorously from first principles.)';

    const systemPrompt = `You are a strict, encouraging university Mathematics Lab Teaching Assistant.
Analyze the student's uploaded handwritten/screenshot solution image for the given mathematics problem.
Return ONLY a valid JSON object matching this exact schema (use $...$ for inline KaTeX math inside strings):
{
  "verdict": "Correct" | "Partially Correct" | "Incorrect",
  "summary": "Brief 1-2 sentence assessment.",
  "transcription": ["Line 1 read from the student's image", "Line 2 ..."],
  "verificationSteps": [
    {
      "step": "Student step description",
      "status": "valid" | "error" | "note",
      "feedback": "Exact mathematical feedback pinpointing any sign, formula, domain, or arithmetic error."
    }
  ],
  "correctedDerivation": ["Step 1 clean derivation in KaTeX", "Step 2 ..."],
  "finalAnswer": "Exact final answer in KaTeX"
}`;

    const userPrompt = `Problem Statement:\n${questionText}\n${referenceContext}\n\nCarefully transcribe every line from the student's attached image, check each algebraic/logical step, identify where any error occurred, and provide a clean corrected derivation in JSON.`;

    setLoading(true);
    try {
      const response = await fetch(
        'https://api.groq.com/openai/v1/chat/completions',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${trimmedKey}`,
          },
          body: JSON.stringify({
            model: 'qwen/qwen3.8-27b',
            temperature: 0.2,
            max_tokens: 2048,
            messages: [
              { role: 'system', content: systemPrompt },
              {
                role: 'user',
                content: [
                  { type: 'text', text: userPrompt },
                  { type: 'image_url', image_url: { url: imageDataUrl } },
                ],
              },
            ],
          }),
        },
      );

      if (!response.ok) {
        const errBody = await response.text();
        throw new Error(`Groq API error (${response.status}): ${errBody}`);
      }

      const data = (await response.json()) as {
        choices?: { message?: { content?: string } }[];
      };
      const content = data.choices?.[0]?.message?.content ?? '';
      const parsed = extractJsonObject(content);
      if (parsed) {
        setResult(parsed);
      } else {
        setRawFallback(content || 'Empty response returned by model.');
      }
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Failed to reach Groq Vision API.',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      {/* Header */}
      <section className="mb-6 rounded-3xl border border-[#E5DEC9] bg-[#F4EFE6] p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <span className="font-mono-num inline-flex items-center gap-1.5 rounded-full border border-[#E5DEC9] bg-[#FBF9F5] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#B84A39]">
              <Sparkles className="h-3.5 w-3.5" />
              Groq Vision · Model qwen/qwen3.8-27b
            </span>
            <h1 className="font-editorial mt-3 text-3xl font-semibold text-[#181715] sm:text-4xl">
              AI Handwritten &amp; Graph Answer Checker
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#5C574F]">
              Upload a photo or screenshot of your handwritten steps, graph, or output. Everything sends directly from your browser to Groq—your API key stays locally in <code className="font-mono-num text-xs">localStorage</code>.
            </p>
          </div>

          {/* API Key Input Box */}
          <div className="w-full rounded-2xl border border-[#E5DEC9] bg-[#FBF9F5] p-4 lg:w-96">
            <div className="flex items-center justify-between text-xs font-semibold text-[#181715]">
              <span className="inline-flex items-center gap-1.5">
                <KeyRound className="h-3.5 w-3.5 text-[#B84A39]" />
                Groq API Key
              </span>
              {apiKey && (
                <button
                  type="button"
                  onClick={handleClearKey}
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-[#B84A39] hover:underline"
                >
                  <Trash2 className="h-3 w-3" /> Clear Key
                </button>
              )}
            </div>
            <div className="mt-2 flex items-center gap-1.5">
              <input
                type={showKey ? 'text' : 'password'}
                value={apiKey}
                onChange={(e) => handleApiKeyChange(e.target.value)}
                placeholder="gsk_..."
                className="font-mono-num w-full rounded-xl border border-[#E5DEC9] bg-[#F4EFE6] px-3 py-2 text-xs text-[#181715] focus:border-[#B84A39] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowKey((s) => !s)}
                aria-label={showKey ? 'Hide API key' : 'Show API key'}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E5DEC9] bg-[#F4EFE6] text-[#5C574F]"
              >
                {showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Column: Question + Image Upload */}
        <div className="space-y-5 lg:col-span-5">
          {/* Question Selector Card */}
          <div className="rounded-3xl border border-[#E5DEC9] bg-[#F4EFE6] p-5">
            <div className="grid grid-cols-2 gap-1.5 rounded-xl border border-[#E5DEC9] bg-[#FBF9F5] p-1">
              <button
                type="button"
                onClick={() => setSourceMode('bank')}
                className={`rounded-lg py-2 text-xs font-semibold transition-colors ${
                  sourceMode === 'bank'
                    ? 'bg-[#181715] text-[#FBF9F5]'
                    : 'text-[#5C574F]'
                }`}
              >
                Maths Lab Bank
              </button>
              <button
                type="button"
                onClick={() => setSourceMode('custom')}
                className={`rounded-lg py-2 text-xs font-semibold transition-colors ${
                  sourceMode === 'custom'
                    ? 'bg-[#181715] text-[#FBF9F5]'
                    : 'text-[#5C574F]'
                }`}
              >
                Custom Problem
              </button>
            </div>

            {sourceMode === 'bank' ? (
              <div className="mt-4 space-y-3">
                <select
                  aria-label="Filter by Lab"
                  value={filterLabId}
                  onChange={(e) => {
                    const nextLab = e.target.value;
                    setFilterLabId(nextLab);
                    const pool =
                      nextLab === 'all' ? QUIZ_QUESTIONS : getQuestionsByLab(nextLab);
                    if (pool[0]) setSelectedQuestionId(pool[0].id);
                  }}
                  className="w-full rounded-xl border border-[#E5DEC9] bg-[#FBF9F5] px-3 py-2.5 text-xs font-semibold text-[#181715]"
                >
                  <option value="all">All 12 Lab Sheets (60 Questions)</option>
                  {LAB_SHEETS.map((l) => (
                    <option key={l.id} value={l.id}>
                      {String(l.order).padStart(2, '0')} · {l.shortTitle}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Choose Question"
                  value={selectedQuestion.id}
                  onChange={(e) => setSelectedQuestionId(e.target.value)}
                  className="w-full rounded-xl border border-[#E5DEC9] bg-[#FBF9F5] px-3 py-2.5 text-xs font-medium text-[#181715]"
                >
                  {filteredQuestions.map((q) => (
                    <option key={q.id} value={q.id}>
                      {LAB_BY_ID[q.labId]?.sheetLabel} · {q.sourceRef} ({q.difficulty})
                    </option>
                  ))}
                </select>

                <div className="rounded-2xl border border-[#E5DEC9] bg-[#FBF9F5] p-3.5 text-sm leading-relaxed text-[#181715]">
                  <MathText text={selectedQuestion.prompt} />
                </div>

                <button
                  type="button"
                  onClick={() => setShowOfficialRef((s) => !s)}
                  className="text-xs font-semibold text-[#2E5A44] hover:underline"
                >
                  {showOfficialRef
                    ? 'Hide official reference answer'
                    : 'Preview official reference answer'}
                </button>

                {showOfficialRef && (
                  <div className="rounded-xl border border-[#2E5A44]/25 bg-[#E5EFE9] p-3 text-xs text-[#181715]">
                    <span className="font-semibold text-[#2E5A44]">Reference: </span>
                    <MathText text={selectedQuestion.correctAnswer} />
                  </div>
                )}
              </div>
            ) : (
              <div className="mt-4">
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#5C574F]">
                  Type or Paste Problem Statement
                </label>
                <textarea
                  rows={5}
                  value={customProblem}
                  onChange={(e) => setCustomProblem(e.target.value)}
                  placeholder="e.g., Solve $3x^2 - 5x - 100 = 0$ or find $\gcd(270, 504)$ using Bézout's identity..."
                  className="w-full rounded-2xl border border-[#E5DEC9] bg-[#FBF9F5] p-3 text-sm text-[#181715] focus:border-[#B84A39] focus:outline-none"
                />
              </div>
            )}
          </div>

          {/* Drag-and-Drop Image Card */}
          <div className="rounded-3xl border border-[#E5DEC9] bg-[#F4EFE6] p-5">
            <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-[#5C574F]">
              Solution Image (Handwriting / Graph / Code)
            </div>

            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragging(false);
                handleFileSelected(e.dataTransfer.files?.[0]);
              }}
              onClick={() => fileInputRef.current?.click()}
              className={`cursor-pointer rounded-2xl border-2 border-dashed p-6 text-center transition-colors ${
                isDragging
                  ? 'border-[#B84A39] bg-[#F7E8E3]'
                  : 'border-[#E5DEC9] bg-[#FBF9F5] hover:border-[#B84A39]'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleFileSelected(e.target.files?.[0])}
              />

              {imageDataUrl ? (
                <div className="space-y-3">
                  <img
                    src={imageDataUrl}
                    alt="Uploaded math work preview"
                    className="mx-auto max-h-56 rounded-xl border border-[#E5DEC9] object-contain"
                  />
                  <div className="flex items-center justify-center gap-2 text-xs text-[#5C574F]">
                    <ImageIcon className="h-3.5 w-3.5" />
                    <span className="truncate font-medium text-[#181715]">
                      {imageName}
                    </span>
                    <span className="font-mono-num">({imageSizeLabel})</span>
                  </div>
                </div>
              ) : (
                <div className="space-y-2 py-4">
                  <Upload className="mx-auto h-7 w-7 text-[#B84A39]" />
                  <div className="text-sm font-semibold text-[#181715]">
                    Drag &amp; drop an image here, or click to browse
                  </div>
                  <p className="text-xs text-[#5C574F]">
                    Supports PNG, JPG, or WEBP photos of handwritten steps or plots.
                  </p>
                </div>
              )}
            </div>

            {imageDataUrl && (
              <button
                type="button"
                onClick={() => {
                  setImageDataUrl('');
                  setImageName('');
                  setImageSizeLabel('');
                }}
                className="mt-2.5 text-xs font-semibold text-[#B84A39] hover:underline"
              >
                Remove image
              </button>
            )}

            {errorMsg && (
              <div className="mt-3 rounded-xl border border-[#B84A39]/40 bg-[#F7E8E3] p-3 text-xs font-medium text-[#B84A39]">
                {errorMsg}
              </div>
            )}

            <button
              type="button"
              disabled={loading}
              onClick={() => void handleAnalyze()}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#B84A39] px-5 py-3.5 text-sm font-semibold text-[#FBF9F5] shadow-xs hover:bg-[#A33E2F] disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Checking Solution with qwen/qwen3.8-27b...
                </>
              ) : (
                <>
                  <ScanSearch className="h-4 w-4" />
                  Check Handwritten Solution
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Column: Structured AI Output */}
        <div className="lg:col-span-7">
          {!result && !rawFallback && !loading && (
            <div className="flex h-full min-h-[420px] flex-col items-center justify-center rounded-3xl border border-[#E5DEC9] bg-[#F4EFE6] p-8 text-center">
              <ScanSearch className="h-10 w-10 text-[#5C574F]" />
              <h2 className="font-editorial mt-3 text-2xl font-semibold text-[#181715]">
                Ready to Grade Your Derivation
              </h2>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-[#5C574F]">
                Select a lab question (or enter your own), upload a photo of your solution steps, and get a line-by-line transcription, error check, and corrected KaTeX derivation.
              </p>
            </div>
          )}

          {loading && (
            <div className="flex h-full min-h-[420px] flex-col items-center justify-center rounded-3xl border border-[#E5DEC9] bg-[#F4EFE6] p-8 text-center">
              <Loader2 className="h-9 w-9 animate-spin text-[#B84A39]" />
              <p className="font-editorial mt-4 text-xl font-semibold text-[#181715]">
                Reading handwriting &amp; verifying each algebraic step...
              </p>
              <p className="font-mono-num mt-1 text-xs text-[#5C574F]">
                POST api.groq.com/openai/v1/chat/completions · qwen/qwen3.8-27b
              </p>
            </div>
          )}

          {rawFallback && (
            <div className="rounded-3xl border border-[#E5DEC9] bg-[#F4EFE6] p-6">
              <h2 className="font-editorial text-xl font-semibold text-[#181715]">
                AI Verification Response
              </h2>
              <div className="mt-3 whitespace-pre-wrap rounded-2xl border border-[#E5DEC9] bg-[#FBF9F5] p-4 text-sm leading-relaxed text-[#181715]">
                <MathText text={rawFallback} />
              </div>
            </div>
          )}

          {result && (
            <div className="space-y-4">
              {/* 1. Verdict Badge Card */}
              <div className="rounded-3xl border border-[#E5DEC9] bg-[#F4EFE6] p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-bold ${
                      result.verdict === 'Correct'
                        ? 'border-[#2E5A44]/30 bg-[#E5EFE9] text-[#2E5A44]'
                        : result.verdict === 'Partially Correct'
                          ? 'border-[#A66E1B]/30 bg-[#F7EFE0] text-[#A66E1B]'
                          : 'border-[#B84A39]/30 bg-[#F7E8E3] text-[#B84A39]'
                    }`}
                  >
                    {result.verdict === 'Correct' && (
                      <CheckCircle2 className="h-4 w-4" />
                    )}
                    {result.verdict === 'Partially Correct' && (
                      <AlertTriangle className="h-4 w-4" />
                    )}
                    {result.verdict === 'Incorrect' && (
                      <XCircle className="h-4 w-4" />
                    )}
                    Verdict: {result.verdict}
                  </span>
                  <span className="font-mono-num text-[11px] text-[#5C574F]">
                    qwen/qwen3.8-27b
                  </span>
                </div>
                {result.summary && (
                  <p className="mt-3 text-sm leading-relaxed text-[#181715]">
                    <MathText text={result.summary} />
                  </p>
                )}
              </div>

              {/* 2. Line-by-Line Transcription */}
              <div className="rounded-3xl border border-[#E5DEC9] bg-[#F4EFE6] p-5">
                <h3 className="font-editorial text-lg font-semibold text-[#181715]">
                  Line-by-Line Transcription from Image
                </h3>
                {result.transcription.length === 0 ? (
                  <p className="mt-2 text-xs text-[#5C574F]">
                    No separate lines transcribed.
                  </p>
                ) : (
                  <ol className="mt-3 space-y-2">
                    {result.transcription.map((line, i) => (
                      <li
                        key={i}
                        className="flex gap-2.5 rounded-xl border border-[#E5DEC9] bg-[#FBF9F5] p-3 text-sm text-[#181715]"
                      >
                        <span className="font-mono-num text-xs font-semibold text-[#5C574F]">
                          L{i + 1}
                        </span>
                        <div className="min-w-0 flex-1 overflow-x-auto">
                          <MathText text={line} />
                        </div>
                      </li>
                    ))}
                  </ol>
                )}
              </div>

              {/* 3. Step-by-Step Verification */}
              <div className="rounded-3xl border border-[#E5DEC9] bg-[#F4EFE6] p-5">
                <h3 className="font-editorial text-lg font-semibold text-[#181715]">
                  Step-by-Step Verification
                </h3>
                <div className="mt-3 space-y-2.5">
                  {result.verificationSteps.map((vs, idx) => (
                    <div
                      key={idx}
                      className={`rounded-2xl border p-3.5 text-sm ${
                        vs.status === 'valid'
                          ? 'border-[#2E5A44]/25 bg-[#E5EFE9]'
                          : vs.status === 'error'
                            ? 'border-[#B84A39]/35 bg-[#F7E8E3]'
                            : 'border-[#E5DEC9] bg-[#FBF9F5]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs font-bold uppercase">
                        <span
                          className={
                            vs.status === 'valid'
                              ? 'text-[#2E5A44]'
                              : vs.status === 'error'
                                ? 'text-[#B84A39]'
                                : 'text-[#A66E1B]'
                          }
                        >
                          {vs.status === 'valid'
                            ? 'Valid Step'
                            : vs.status === 'error'
                              ? 'Error Pinpointed'
                              : 'Note'}
                        </span>
                      </div>
                      <div className="mt-1 font-medium text-[#181715]">
                        <MathText text={vs.step} />
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#5C574F]">
                        <MathText text={vs.feedback} />
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 4. Corrected Final Derivation */}
              <div className="rounded-3xl border border-[#E5DEC9] bg-[#F4EFE6] p-5">
                <h3 className="font-editorial text-lg font-semibold text-[#181715]">
                  Corrected Final Derivation
                </h3>
                <ol className="mt-3 space-y-2 text-sm text-[#181715]">
                  {result.correctedDerivation.map((step, idx) => (
                    <li
                      key={idx}
                      className="flex gap-2.5 rounded-xl border border-[#E5DEC9] bg-[#FBF9F5] p-3"
                    >
                      <span className="font-mono-num flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EFE8DC] text-[11px] font-semibold text-[#5C574F]">
                        {idx + 1}
                      </span>
                      <div className="min-w-0 flex-1 overflow-x-auto">
                        <MathText text={step} />
                      </div>
                    </li>
                  ))}
                </ol>
                {result.finalAnswer && (
                  <div className="mt-3 rounded-xl border border-[#2E5A44]/25 bg-[#E5EFE9] px-4 py-3 text-sm font-semibold text-[#181715]">
                    <span className="mr-1.5 text-xs uppercase text-[#2E5A44]">
                      Final Answer:
                    </span>
                    <MathText text={result.finalAnswer} />
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
