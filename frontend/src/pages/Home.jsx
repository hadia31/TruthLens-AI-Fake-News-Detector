import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Shield, Zap, CheckCircle, ArrowRight, FileOutput, BarChart2, Cpu, Database } from 'lucide-react'
import ArticleInput from '../components/ArticleInput'
import ScanAnimation from '../components/ScanAnimation'

const journeySteps = [
  { num: '01', title: 'OPEN',    desc: 'Visit TruthLens'          },
  { num: '02', title: 'SUBMIT',  desc: 'Paste text or URL'        },
  { num: '03', title: 'ANALYZE', desc: 'Start the scan'           },
  { num: '04', title: 'REVIEW',  desc: 'Inspect score & evidence' },
  { num: '05', title: 'EXPORT',  desc: 'Generate report'          },
]

export default function Home() {
  const navigate = useNavigate()
  const [activeStep, setActiveStep] = useState(null)

  return (
    <section className="relative min-h-screen bg-[#06090e] pt-24 pb-10 px-6 md:px-14 flex flex-col justify-between">
      {/* Top Lime-Green Progress Accent Bar */}
      <div className="fixed top-16 left-0 w-full h-[3px] bg-white/10 z-30">
        <div
          className="h-full bg-[#84cc16] transition-all duration-300"
          style={{
            width:
              activeStep === '01' ? '20%' :
              activeStep === '02' ? '40%' :
              activeStep === '03' ? '60%' :
              activeStep === '04' ? '80%' :
              activeStep === '05' ? '100%' : '38%'
          }}
        />
      </div>

      <div className="max-w-7xl w-full mx-auto my-auto">
        {/* Header */}
        <div className="mb-12">
          <p className="text-[#84cc16] font-mono text-xs font-bold tracking-widest uppercase mb-3">
            02 / USER JOURNEY
          </p>
          <h1 className="font-display font-bold text-3xl md:text-5xl text-white tracking-tight mb-3">
            How a user interacts with the project
          </h1>
          <p className="text-gray-400 text-sm md:text-base">
            A simple path from article submission to a structured credibility overview.
          </p>
        </div>

        {/* 5 Clickable Step Cards with Arrows */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-stretch">
          {journeySteps.map((item, idx) => (
            <div key={item.num} className="relative flex items-center">
              <button
                type="button"
                onClick={() => setActiveStep(activeStep === item.num ? null : item.num)}
                className={`w-full h-44 rounded-2xl bg-[#0e141b] border px-6 py-8 text-center flex flex-col justify-center items-center transition-all cursor-pointer ${
                  activeStep === item.num
                    ? 'border-[#84cc16] shadow-lg shadow-[#84cc16]/15 scale-[1.02]'
                    : 'border-white/10 hover:border-[#84cc16]/60'
                }`}
              >
                <span className="text-[#84cc16] font-mono text-xs font-bold mb-4">
                  {item.num}
                </span>
                <h2 className="font-display font-bold text-white text-lg tracking-wider uppercase mb-2">
                  {item.title}
                </h2>
                <p className="text-gray-400 text-xs">
                  {item.desc}
                </p>
              </button>

              {idx < journeySteps.length - 1 && (
                <div className="hidden md:flex items-center justify-center text-[#22c55e] font-bold text-lg -mr-5 ml-1 z-10">
                  →
                </div>
              )}
            </div>
          ))}
        </div>
        {/* Dynamic Step Content Area */}
        {!activeStep && (
          <div
            onClick={() => setActiveStep('01')}
            className="mt-10 max-w-4xl mx-auto rounded-2xl bg-[#0b1017] border border-dashed border-white/15 hover:border-[#84cc16]/50 cursor-pointer transition-colors py-7 px-6 text-center"
          >
            <p className="text-[#84cc16] font-mono text-xs font-bold tracking-wider uppercase mb-1">
              + ADD PROJECT SCREENSHOT
            </p>
            <p className="text-gray-300 font-semibold text-xs tracking-wide uppercase mb-1">
              OPTIONAL: HOME PAGE SCREENSHOT
            </p>
            <p className="text-gray-500 text-xs">
              Click any step above (01–05) or click here to preview each stage.
            </p>
          </div>
        )}

        {/* STEP 01: OPEN (Landing Overview) */}
        {activeStep === '01' && (
          <div className="mt-10 rounded-2xl bg-[#0b1017] border border-white/10 p-8 grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <span className="text-xs font-mono text-[#84cc16] uppercase tracking-wider">Step 01 — Landing Page</span>
              <h3 className="font-display font-bold text-3xl text-white mt-2 mb-3">
                Don't share misinformation. Verify it first.
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-5">
                TruthLens runs 100% locally on your machine using Ollama LLM, GDELT, and spaCy NLP — zero cost and zero data shared.
              </p>
              <div className="flex flex-wrap gap-3 text-xs text-gray-400 mb-6">
                {['100% Free', 'Offline Local AI', 'No Login Needed'].map((t) => (
                  <span key={t} className="flex items-center gap-1.5">
                    <CheckCircle size={13} className="text-[#84cc16]" /> {t}
                  </span>
                ))}
              </div>
              <button onClick={() => setActiveStep('02')} className="btn-primary text-xs">
                Next: Submit Article <ArrowRight size={14} />
              </button>
            </div>
            <ScanAnimation />
          </div>
        )}

        {/* STEP 02: SUBMIT (Article / URL Input) */}
        {activeStep === '02' && (
          <div className="mt-10 max-w-2xl mx-auto">
            <ArticleInput compact={false} />
          </div>
        )}

        {/* STEP 03: ANALYZE (AI Pipeline) */}
        {activeStep === '03' && (
          <div className="mt-10 rounded-2xl bg-[#0b1017] border border-white/10 p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <span className="text-xs font-mono text-[#84cc16] uppercase tracking-wider">Step 03 — Local AI Scan</span>
                <h3 className="font-display font-bold text-2xl text-white mt-1">
                  7-Module Verification Pipeline
                </h3>
              </div>
              <button onClick={() => navigate('/analyze')} className="btn-primary text-xs">
                <Zap size={14} /> Open Full Analyzer <ArrowRight size={14} />
              </button>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { icon: Cpu,       title: '1. Claim Extraction', desc: 'Local Ollama isolates key factual statements.' },
                { icon: Database,  title: '2. Cross-Reference',  desc: 'Checks claims against GDELT & Guardian API.' },
                { icon: Shield,    title: '3. Bias & Fallacies', desc: 'spaCy flags 12 logical fallacies & bias tone.' },
                { icon: BarChart2, title: '4. Credibility Score',desc: 'Computes composite 0–100 trustworthiness score.' },
              ].map((m) => (
                <div key={m.title} className="rounded-xl bg-[#0e141b] border border-white/10 p-4">
                  <m.icon size={18} className="text-[#84cc16] mb-2" />
                  <h4 className="text-white font-semibold text-sm mb-1">{m.title}</h4>
                  <p className="text-gray-400 text-xs">{m.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STEP 04: REVIEW (Score & Evidence) */}
        {activeStep === '04' && (
          <div className="mt-10 rounded-2xl bg-[#0b1017] border border-white/10 p-8 grid md:grid-cols-3 gap-6 items-center">
            <div className="rounded-xl bg-[#0e141b] border border-[#84cc16]/40 p-6 text-center">
              <p className="text-xs font-mono text-gray-400 uppercase mb-1">Credibility Score</p>
              <p className="font-display font-extrabold text-5xl text-[#84cc16]">78<span className="text-lg text-gray-500">/100</span></p>
              <p className="text-xs text-green-400 mt-2">Mostly Reliable • Low Bias</p>
            </div>
            <div className="md:col-span-2 space-y-3">
              <span className="text-xs font-mono text-[#84cc16] uppercase tracking-wider">Step 04 — Evidence & Heatmap Review</span>
              <h3 className="font-display font-bold text-xl text-white">Sentence-Level Evidence Breakdown</h3>
              <p className="text-xs text-gray-300 bg-green-500/10 border border-green-500/20 rounded-lg p-3">
                ✓ Verified Claim: Corroborated by 4 independent news sources via GDELT & The Guardian.
              </p>
              <p className="text-xs text-yellow-300 bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-3">
                ⚠ Emotional Framing: 1 sentence flagged for sensational wording; 0 logical fallacies detected.
              </p>
            </div>
          </div>
        )}

        {/* STEP 05: EXPORT (Generate Report) */}
        {activeStep === '05' && (
          <div className="mt-10 rounded-2xl bg-[#0b1017] border border-white/10 p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <span className="text-xs font-mono text-[#84cc16] uppercase tracking-wider">Step 05 — Export & Share</span>
              <h3 className="font-display font-bold text-2xl text-white mt-1 mb-2">
                Downloadable PDF & Shareable Credibility Card
              </h3>
              <p className="text-gray-400 text-sm max-w-xl">
                Export the complete claim verification table, bias breakdown, and credibility score as a clean PDF report — no account needed.
              </p>
            </div>
            <div className="flex gap-3">
              <button onClick={() => navigate('/analyze')} className="btn-primary text-xs">
                <FileOutput size={15} /> Try Live Export
              </button>
              <button onClick={() => navigate('/about')} className="btn-secondary text-xs">
                Project Architecture
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Slide Footer */}
      <div className="max-w-7xl w-full mx-auto pt-8 flex items-center justify-between text-[11px] font-mono text-gray-500 tracking-wider uppercase">
        <span>TRUTHLENS / AI FAKE NEWS DETECTOR</span>
        <span>{activeStep || '05'}</span>
      </div>
    </section>
  )
}
