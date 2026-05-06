import { useState, useCallback } from "react";

const ISSUES = [
  { id: "fiscal", label: "Fiscal Policy & Budget", icon: "💰" },
  { id: "immigration", label: "Immigration", icon: "🛂" },
  { id: "climate", label: "Climate & Energy", icon: "🌿" },
  { id: "healthcare", label: "Health Care", icon: "🏥" },
  { id: "education", label: "Education", icon: "🎓" },
  { id: "tech", label: "Scientific Research", icon: "🔬" },
];

const QUESTIONS = {
  fiscal: [
    {
      id: "f1",
      q: "How should California address its $20–35 billion structural deficit?",
      options: [
        { text: "Protect public investments; use state power to backfill federal cuts", scores: { Becerra: 3 } },
        { text: "Eliminate the income tax by massively expanding in-state oil & gas production", scores: { Bianco: 3 } },
        { text: "Cut 18% of the state budget and eliminate income tax for those earning under $100K", scores: { Hilton: 3 } },
        { text: "No tax hikes; tie state agency pay to performance outcomes", scores: { Mahan: 3 } },
        { text: "Raise corporate taxes on large businesses while cutting middle-class income taxes", scores: { Porter: 3 } },
        { text: "Impose a wealth tax on billionaires' assets and raise property taxes on businesses", scores: { Steyer: 3 } },
        { text: "Veto multi-billion-dollar tax hikes; require rigorous agency audits before new revenue", scores: { Villaraigosa: 3 } },
      ],
    },
    {
      id: "f2",
      q: "What's your view on gas prices and consumer cost relief?",
      options: [
        { text: "Freeze utility and insurance rates via emergency declaration", scores: { Becerra: 3 } },
        { text: "Eliminate the gas tax by expanding oil production", scores: { Bianco: 3 } },
        { text: "Promise $3/gallon gas through deregulation and suspending environmental mandates", scores: { Hilton: 3 } },
        { text: "Temporarily suspend the state gas tax for immediate relief", scores: { Mahan: 3 } },
        { text: "Hold corporate polluters financially accountable to lower consumer costs", scores: { Porter: 3 } },
        { text: "Challenge PG&E's monopoly to achieve a 25% reduction in energy bills", scores: { Steyer: 3 } },
        { text: "Focus on spending discipline before seeking new revenue from consumers", scores: { Villaraigosa: 3 } },
      ],
    },
    {
      id: "f3",
      q: "Which best describes your philosophy on government spending?",
      options: [
        { text: "Expanded healthcare coverage is a long-term cost-saving investment for the state", scores: { Becerra: 3, Porter: 1 } },
        { text: "The state must live within its means like any working family", scores: { Villaraigosa: 3, Mahan: 1 } },
        { text: "Government efficiency tools (like CalDOGE) can find hundreds of billions in waste", scores: { Hilton: 3, Bianco: 1 } },
        { text: "Tech-driven reform and performance metrics can deliver more with existing funds", scores: { Mahan: 3 } },
        { text: "Corporations and the ultra-wealthy must fund the public goods they benefit from", scores: { Steyer: 3, Porter: 1 } },
      ],
    },
  ],
  immigration: [
    {
      id: "i1",
      q: "What should California's relationship with federal immigration enforcement (ICE) look like?",
      options: [
        { text: "Lead the state as a legal bulwark against federal immigration raids", scores: { Becerra: 3 } },
        { text: "Fully repeal California's sanctuary laws and cooperate with ICE", scores: { Bianco: 3 } },
        { text: "End sanctuary protections and stop providing free services to undocumented immigrants", scores: { Hilton: 3 } },
        { text: "Focus on public safety basics with a moderate, pragmatic approach", scores: { Mahan: 3 } },
        { text: "Maintain sanctuary protections and provide healthcare to all low-income residents regardless of status", scores: { Porter: 3, Becerra: 1 } },
        { text: "Treat ICE agents who violate state law as criminals; aggressively prosecute violations", scores: { Steyer: 3 } },
        { text: "Pursue an 'ICE Accountability Plan' focused on transparency and civil rights protection", scores: { Villaraigosa: 3 } },
      ],
    },
    {
      id: "i2",
      q: "Should California provide state-funded healthcare to undocumented, low-income residents?",
      options: [
        { text: "Yes — it's a matter of fundamental rights and long-term cost savings", scores: { Becerra: 3, Porter: 2, Steyer: 2 } },
        { text: "No — this inflates costs for taxpayers and should be ended immediately", scores: { Hilton: 3, Bianco: 2 } },
        { text: "Yes, but we need transparency about costs and a plan to make it sustainable", scores: { Villaraigosa: 3, Mahan: 1 } },
        { text: "Focus first on citizens and legal residents before expanding coverage further", scores: { Mahan: 3 } },
      ],
    },
    {
      id: "i3",
      q: "How should California respond to federal immigration policies it disagrees with?",
      options: [
        { text: "Use the state Attorney General's office to file lawsuits against federal overreach", scores: { Becerra: 3 } },
        { text: "Comply with and support federal enforcement — state resistance is unlawful", scores: { Bianco: 3, Hilton: 2 } },
        { text: "Pass legislation to actively obstruct federal agents who violate state law", scores: { Steyer: 3, Porter: 1 } },
        { text: "Negotiate diplomatically while protecting civil rights through transparency measures", scores: { Villaraigosa: 3 } },
        { text: "Focus on state-level policies rather than picking fights with the federal government", scores: { Mahan: 3 } },
      ],
    },
  ],
  climate: [
    {
      id: "c1",
      q: "How should California balance its aggressive climate mandates with high energy costs?",
      options: [
        { text: "Declare a climate emergency while revising mandates to keep fuel affordable", scores: { Becerra: 3 } },
        { text: "Overturn environmental regulations entirely and boost oil & gas production", scores: { Bianco: 3 } },
        { text: "Suspend environmental regulations to bring gas prices down to $3/gallon", scores: { Hilton: 3 } },
        { text: "Reform CEQA permitting to speed up clean energy infrastructure", scores: { Mahan: 3 } },
        { text: "Tax corporate polluters to fund the transition rather than shifting costs to consumers", scores: { Porter: 3 } },
        { text: "Challenge PG&E's monopoly and shift energy cost burden to corporations", scores: { Steyer: 3 } },
        { text: "Place a moratorium on new climate regulations while using oil as a transition fuel", scores: { Villaraigosa: 3 } },
      ],
    },
    {
      id: "c2",
      q: "What's your view on California's EV subsidies and the gas-powered vehicle phase-out?",
      options: [
        { text: "Support the transition but adjust timelines to prevent economic hardship", scores: { Becerra: 3, Villaraigosa: 1 } },
        { text: "End EV subsidies — they benefit the wealthy while hurting working-class taxpayers", scores: { Hilton: 3, Bianco: 2 } },
        { text: "Accelerate the transition by making corporations pay for it, not consumers", scores: { Porter: 3, Steyer: 2 } },
        { text: "Use public-private partnerships to drive adoption without mandates", scores: { Mahan: 3 } },
        { text: "The phase-out is too aggressive — oil and gas are still needed as transition fuels", scores: { Bianco: 3, Villaraigosa: 2 } },
      ],
    },
    {
      id: "c3",
      q: "What should happen to high-speed rail and major green infrastructure projects?",
      options: [
        { text: "Fund and complete them as critical long-term investments", scores: { Steyer: 3, Becerra: 2, Porter: 1 } },
        { text: "Kill or pause them — they are over budget and divert funds from immediate needs", scores: { Hilton: 3, Bianco: 2 } },
        { text: "Reform oversight and tie funding to measurable milestones", scores: { Mahan: 3, Villaraigosa: 2 } },
        { text: "Redirect funds to more immediate affordability priorities", scores: { Bianco: 3, Mahan: 1 } },
      ],
    },
  ],
  healthcare: [
    {
      id: "h1",
      q: "Should California move to a state-run single-payer healthcare system (CalCare)?",
      options: [
        { text: "Build toward it gradually — express support while maintaining flexibility", scores: { Becerra: 3 } },
        { text: "No — deregulate and let market competition drive down costs", scores: { Bianco: 3, Hilton: 2 } },
        { text: "End government-provided care for undocumented immigrants as a cost-cutting first step", scores: { Hilton: 3 } },
        { text: "Use technology to cut 30% administrative overhead instead of a government takeover", scores: { Mahan: 3 } },
        { text: "Yes — single-payer is the only viable path forward, full stop", scores: { Porter: 3, Steyer: 2 } },
        { text: "Yes — the system is too broken to fix; corporate tax increases can fund it", scores: { Steyer: 3, Porter: 1 } },
        { text: "No — offer a public option instead; fund a $500M healthcare workforce program", scores: { Villaraigosa: 3 } },
      ],
    },
    {
      id: "h2",
      q: "How should California handle the cost of healthcare for low-income residents?",
      options: [
        { text: "Defend and expand the ACA framework; use state power to fill federal gaps", scores: { Becerra: 3 } },
        { text: "Cut costs by reducing state mandates and opening up insurance competition", scores: { Bianco: 3, Hilton: 1 } },
        { text: "Raise corporate taxes so businesses — not individuals — bear the cost", scores: { Porter: 3, Steyer: 2 } },
        { text: "Use efficiency reforms and technology to deliver more care with existing funds", scores: { Mahan: 3 } },
        { text: "Fund it by shifting wealth from billionaires and large property owners", scores: { Steyer: 3 } },
        { text: "Build a public option to create competition and drive down private plan costs", scores: { Villaraigosa: 3 } },
      ],
    },
    {
      id: "h3",
      q: "A candidate refuses to give a yes/no answer on single-payer healthcare. How do you feel?",
      options: [
        { text: "It's disqualifying — voters deserve a clear commitment", scores: { Porter: 3, Steyer: 1 } },
        { text: "It's understandable — healthcare is complex and requires pragmatic flexibility", scores: { Becerra: 3, Villaraigosa: 2, Mahan: 1 } },
        { text: "It's a sign they're hiding their true position to secure endorsements", scores: { Porter: 2, Steyer: 2 } },
        { text: "Single-payer is fiscally unrealistic regardless — the question is moot", scores: { Villaraigosa: 3, Mahan: 2, Hilton: 1 } },
      ],
    },
  ],
  education: [
    {
      id: "e1",
      q: "What is the biggest problem with California's K-12 education system?",
      options: [
        { text: "Underfunding — we need more revenue dedicated to early childhood and schools", scores: { Becerra: 3, Steyer: 2 } },
        { text: "Bureaucracy and special interests swallow existing funds without improving outcomes", scores: { Hilton: 3, Bianco: 2 } },
        { text: "Lack of accountability — pay and funding should be tied to measurable results", scores: { Mahan: 3, Villaraigosa: 2 } },
        { text: "No real competition or choice — parents need school choice options", scores: { Hilton: 3 } },
        { text: "Corporate exploitation of students through predatory pricing — make college free", scores: { Porter: 3, Steyer: 2 } },
      ],
    },
    {
      id: "e2",
      q: "Should California offer free tuition at state universities and community colleges?",
      options: [
        { text: "Yes — fund it through corporate and wealth taxes", scores: { Porter: 3, Steyer: 2 } },
        { text: "Yes — from preschool at age 3 all the way through community college", scores: { Steyer: 3 } },
        { text: "No — focus on expanding financial aid and dual-enrollment programs instead", scores: { Villaraigosa: 3, Mahan: 1 } },
        { text: "No — tie university funding to performance and workforce outcomes", scores: { Mahan: 3, Hilton: 1 } },
        { text: "Cut waste first; the funding is already there but being misused", scores: { Bianco: 3, Hilton: 2 } },
      ],
    },
    {
      id: "e3",
      q: "What's the best way to measure whether education policy is working?",
      options: [
        { text: "Track whether the state reaches the top 10 in reading and math scores within 2 years", scores: { Villaraigosa: 3 } },
        { text: "Measure reductions in teacher shortages and improved retention rates", scores: { Steyer: 3, Becerra: 1 } },
        { text: "Tie school funding directly to student performance outcomes", scores: { Mahan: 3, Hilton: 1 } },
        { text: "Measure corporate accountability and reduction in student debt", scores: { Porter: 3 } },
        { text: "Track reduction in administrative spending vs. classroom spending", scores: { Hilton: 3, Bianco: 2 } },
      ],
    },
  ],
  tech: [
    {
      id: "t1",
      q: "How should California govern the growth of artificial intelligence?",
      options: [
        { text: "Fund 'CalCompute' to give startups and researchers equitable AI infrastructure access; require human review of automated decisions", scores: { Becerra: 3 } },
        { text: "Broadly deregulate to foster innovation and remove what's stifling the tech economy", scores: { Hilton: 3, Bianco: 1 } },
        { text: "Drive AI growth through public-private partnerships to keep CA as the global AI hub", scores: { Mahan: 3 } },
        { text: "Hold corporations accountable for how AI affects consumers and workers", scores: { Porter: 3 } },
        { text: "Impose an 'AI fee' on tech companies to support workers displaced by automation", scores: { Steyer: 3 } },
        { text: "Use AI and innovation to drive economic mobility for all Californians", scores: { Villaraigosa: 3 } },
      ],
    },
    {
      id: "t2",
      q: "What role should the state play in funding scientific and technological research?",
      options: [
        { text: "Actively fund public AI infrastructure to prevent private monopolies", scores: { Becerra: 3, Steyer: 1 } },
        { text: "Audit and cut grants to organizations doing 'political organizing' disguised as research", scores: { Hilton: 3, Bianco: 2 } },
        { text: "Facilitate public-private partnerships; keep government out of picking winners", scores: { Mahan: 3 } },
        { text: "Use corporate accountability measures to ensure tech investment benefits everyone", scores: { Porter: 3 } },
        { text: "Tax AI usage to fund a transition fund for displaced workers and new research", scores: { Steyer: 3 } },
        { text: "Focus on innovation that drives economic mobility and workforce development", scores: { Villaraigosa: 3 } },
      ],
    },
  ],
};

const CANDIDATES = ["Becerra", "Bianco", "Hilton", "Mahan", "Porter", "Steyer", "Villaraigosa"];
const CANDIDATE_FULL = {
  Becerra: "Xavier Becerra", Bianco: "Chad Bianco", Hilton: "Steve Hilton",
  Mahan: "Matt Mahan", Porter: "Katie Porter", Steyer: "Tom Steyer", Villaraigosa: "Antonio Villaraigosa"
};
const CANDIDATE_PARTY = {
  Becerra: "Democrat", Bianco: "Republican", Hilton: "Republican",
  Mahan: "Democrat", Porter: "Democrat", Steyer: "Democrat", Villaraigosa: "Democrat"
};

const PARTY_COLOR = { Democrat: "#1a56db", Republican: "#e02424" };

function PrioritySlider({ issue, value, onChange, remaining }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
        <span style={{ fontWeight: 600, fontSize: 15 }}>{issue.icon} {issue.label}</span>
        <span style={{
          background: value > 0 ? "#1a56db" : "#e5e7eb",
          color: value > 0 ? "#fff" : "#6b7280",
          borderRadius: 20, padding: "2px 12px", fontWeight: 700, fontSize: 15, minWidth: 42, textAlign: "center"
        }}>{Math.round(value)}</span>
      </div>
      <input type="range" min={0} max={100} value={Math.round(value)}
        onChange={e => onChange(parseInt(e.target.value))}
        style={{ width: "100%", accentColor: "#1a56db" }} />
    </div>
  );
}

function ResultsScreen({ weights, answers, onRestart }) {
  const [explanation, setExplanation] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetched, setFetched] = useState(false);

  const rawScores = {};
  const maxPossible = {};
  CANDIDATES.forEach(c => { rawScores[c] = 0; maxPossible[c] = 0; });

  ISSUES.forEach(issue => {
          const wt = (weights[issue.id] || 0) / 100;
    const qs = QUESTIONS[issue.id];
    qs.forEach(q => {
      const ans = answers[q.id];
      if (ans !== undefined) {
        const opt = q.options[ans];
        CANDIDATES.forEach(c => {
          const s = opt.scores[c] || 0;
          rawScores[c] += s * wt;
        });
        const maxS = Math.max(...q.options.map(o => o.scores[Object.keys(o.scores)[0]] || 0));
        CANDIDATES.forEach(c => {
          maxPossible[c] += maxS * wt;
        });
      }
    });
  });

  const globalMax = Math.max(...CANDIDATES.map(c => rawScores[c]));
  const scores = {};
  CANDIDATES.forEach(c => { scores[c] = globalMax > 0 ? Math.round((rawScores[c] / globalMax) * 100) : 0; });
  const ranked = [...CANDIDATES].sort((a, b) => scores[b] - scores[a]);

  const issueScores = {};
  ISSUES.forEach(issue => {
    issueScores[issue.id] = {};
    CANDIDATES.forEach(c => { issueScores[issue.id][c] = 0; });
    const qs = QUESTIONS[issue.id];
    qs.forEach(q => {
      const ans = answers[q.id];
      if (ans !== undefined) {
        const opt = q.options[ans];
        CANDIDATES.forEach(c => { issueScores[issue.id][c] += opt.scores[c] || 0; });
      }
    });
  });

  const getExplanation = async () => {
    setLoading(true);
    setFetched(true);
    const priorityStr = ISSUES.map(i => `${i.label}: ${weights[i.id] || 0} points`).join(", ");
    const answerSummary = ISSUES.map(issue => {
      const qs = QUESTIONS[issue.id];
      return issue.label + ": " + qs.map(q => {
        const ans = answers[q.id];
        return ans !== undefined ? `"${q.q}" — "${q.options[ans].text}"` : "";
      }).filter(Boolean).join("; ");
    }).join("\n");
    const rankStr = ranked.map((c, i) => `${i + 1}. ${CANDIDATE_FULL[c]} (${CANDIDATE_PARTY[c]}) — score ${scores[c]}/100`).join("\n");

    const prompt = `You are a nonpartisan California voter guide assistant. A voter has completed a questionnaire about the 2026 California Governor's race.

Their issue priorities (out of 100 points): ${priorityStr}

Their policy positions:
${answerSummary}

Based on this, the candidates ranked by alignment:
${rankStr}

Write a concise, nonpartisan explanation (4-6 paragraphs) explaining:
1. Why the top 2-3 candidates aligned well with this voter's priorities
2. Why the bottom candidates aligned less well
3. Any notable tensions or trade-offs in the voter's choices
4. A brief note on what the voter should research further before deciding

Be specific, reference the voter's actual stated priorities and positions. Do not recommend who to vote for.`;

    try {
      const res = await fetch("/.netlify/functions/generate-explanation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt })
      });
      const data = await res.json();
      setExplanation(data.explanation || "Unable to generate explanation.");
    } catch (e) {
      setExplanation("Unable to generate explanation at this time.");
    }
    setLoading(false);
  };

  return (
    <div style={{ maxWidth: 700, margin: "0 auto", padding: "20px 16px" }}>
      <h2 style={{ textAlign: "center", fontSize: 24, fontWeight: 800, marginBottom: 4 }}>Your Results</h2>
      <p style={{ textAlign: "center", color: "#6b7280", marginBottom: 24 }}>Candidates ranked by alignment with your priorities and positions</p>

      {ranked.map((c, i) => (
        <div key={c} style={{
          background: i === 0 ? "#eff6ff" : "#f9fafb",
          border: i === 0 ? "2px solid #1a56db" : "1px solid #e5e7eb",
          borderRadius: 12, padding: "14px 18px", marginBottom: 12
        }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontWeight: 800, fontSize: 20, color: "#6b7280", minWidth: 28 }}>#{i + 1}</span>
              <div>
                <div style={{ fontWeight: 700, fontSize: 17 }}>{CANDIDATE_FULL[c]}</div>
                <div style={{ fontSize: 13, color: PARTY_COLOR[CANDIDATE_PARTY[c]], fontWeight: 600 }}>{CANDIDATE_PARTY[c]}</div>
              </div>
            </div>
            <div style={{
              background: i === 0 ? "#1a56db" : "#6b7280",
              color: "#fff", borderRadius: 8, padding: "4px 14px", fontWeight: 800, fontSize: 18
            }}>{scores[c]}<span style={{ fontSize: 12, fontWeight: 400 }}>/100</span></div>
          </div>
          <div style={{ height: 8, background: "#e5e7eb", borderRadius: 99, overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${scores[c]}%`, background: i === 0 ? "#1a56db" : "#9ca3af", borderRadius: 99, transition: "width 0.8s" }} />
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 8 }}>
            {ISSUES.map(issue => (
              <span key={issue.id} style={{
                fontSize: 11, padding: "2px 8px", borderRadius: 99,
                background: issueScores[issue.id][c] > 0 ? "#dbeafe" : "#f3f4f6",
                color: issueScores[issue.id][c] > 0 ? "#1e40af" : "#9ca3af",
                fontWeight: issueScores[issue.id][c] > 0 ? 600 : 400
              }}>
                {issue.icon} {issue.label}: {issueScores[issue.id][c] > 0 ? "✓" : "–"}
              </span>
            ))}
          </div>
        </div>
      ))}

      <div style={{ margin: "24px 0", background: "#f9fafb", border: "1px solid #e5e7eb", borderRadius: 12, padding: 18 }}>
        <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 8 }}>Your Priority Weights</h3>
        {ISSUES.map(issue => (
          <div key={issue.id} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
            <span style={{ fontSize: 13, minWidth: 180 }}>{issue.icon} {issue.label}</span>
            <div style={{ flex: 1, height: 8, background: "#e5e7eb", borderRadius: 99, overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${weights[issue.id] || 0}%`, background: "#1a56db", borderRadius: 99 }} />
            </div>
            <span style={{ fontSize: 13, fontWeight: 700, minWidth: 32 }}>{weights[issue.id] || 0}</span>
          </div>
        ))}
      </div>

      {!fetched ? (
        <button onClick={getExplanation} style={{
          width: "100%", padding: "14px", background: "#1a56db", color: "#fff",
          border: "none", borderRadius: 10, fontSize: 16, fontWeight: 700, cursor: "pointer", marginBottom: 16
        }}>Generate Personalized Explanation</button>
      ) : loading ? (
        <div style={{ textAlign: "center", padding: 20, color: "#6b7280" }}>Generating your personalized analysis...</div>
      ) : explanation ? (
        <div style={{ background: "#f0f9ff", border: "1px solid #bae6fd", borderRadius: 12, padding: 18, marginBottom: 16 }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 10 }}>Your Personalized Analysis</h3>
          {explanation.split("\n\n").map((p, i) => <p key={i} style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 8, color: "#1e3a5f" }}>{p}</p>)}
        </div>
      ) : null}

      <button onClick={onRestart} style={{
        width: "100%", padding: "12px", background: "#fff", color: "#374151",
        border: "1px solid #d1d5db", borderRadius: 10, fontSize: 15, fontWeight: 600, cursor: "pointer"
      }}>Start Over</button>

      <p style={{ textAlign: "center", fontSize: 12, color: "#9ca3af", marginTop: 16 }}>
        This tool is nonpartisan and for informational purposes only. Based on publicly reported candidate positions as of May 2026.
      </p>
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState("welcome");
  const [weights, setWeights] = useState(() => {
    const w = {}; ISSUES.forEach(i => { w[i.id] = 100 / ISSUES.length; }); return w;
  });
  const [currentIssueIdx, setCurrentIssueIdx] = useState(0);
  const [currentQIdx, setCurrentQIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [selected, setSelected] = useState(null);

  const remaining = 100 - Object.values(weights).reduce((a, b) => a + b, 0);

  const handleWeightChange = (id, val) => {
    setWeights(prev => {
      const others = ISSUES.map(i => i.id).filter(i => i !== id);
      const remaining = 100 - val;
      const newW = { ...prev, [id]: val };
      const otherTotal = others.reduce((a, k) => a + (prev[k] || 0), 0);
      if (otherTotal === 0) {
        const share = Math.floor(remaining / others.length);
        let leftover = remaining - share * others.length;
        others.forEach(k => { newW[k] = share + (leftover-- > 0 ? 1 : 0); });
      } else {
        const otherVals = others.map(k => prev[k]);
        const allEqual = otherVals.every(v => v === otherVals[0]);
        if (allEqual) {
          const share = Math.floor(remaining / others.length);
          let leftover = remaining - share * others.length;
          others.forEach(k => { newW[k] = share + (leftover-- > 0 ? 1 : 0); });
        } else {
          const floats = others.map(k => (prev[k] / otherTotal) * remaining);
          const floors = floats.map(f => Math.floor(f));
          let leftover = remaining - floors.reduce((a, b) => a + b, 0);
          const indices = floats.map((f, i) => [f - floors[i], i])
            .sort((a, b) => b[0] - a[0]);
          indices.forEach(([, i]) => { floors[i] += leftover-- > 0 ? 1 : 0; });
          others.forEach((k, i) => { newW[k] = Math.max(0, floors[i]); });
        }
      }
      return newW;
    });
  };

  const totalPoints = Math.round(Object.values(weights).reduce((a, b) => a + b, 0));

  const currentIssue = ISSUES[currentIssueIdx];
  const currentQs = currentIssue ? QUESTIONS[currentIssue.id] : [];
  const currentQ = currentQs[currentQIdx];

  const allIssueQs = ISSUES.flatMap(i => QUESTIONS[i.id]);
  const answeredCount = Object.keys(answers).length;
  const totalQs = allIssueQs.length;
  const globalQIdx = ISSUES.slice(0, currentIssueIdx).flatMap(i => QUESTIONS[i.id]).length + currentQIdx;

  const handleNext = () => {
    if (selected === null) return;
    const newAnswers = { ...answers, [currentQ.id]: selected };
    setAnswers(newAnswers);
    setSelected(null);
    if (currentQIdx < currentQs.length - 1) {
      setCurrentQIdx(currentQIdx + 1);
    } else if (currentIssueIdx < ISSUES.length - 1) {
      setCurrentIssueIdx(currentIssueIdx + 1);
      setCurrentQIdx(0);
    } else {
      setScreen("results");
    }
  };

  if (screen === "welcome") return (
    <div style={{ maxWidth: 560, margin: "0 auto", padding: "40px 20px", textAlign: "center" }}>
      <div style={{ fontSize: 48, marginBottom: 12 }}>Voting</div>
      <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 8 }}>2026 California Governor</h1>
      <h2 style={{ fontSize: 20, fontWeight: 600, color: "#1a56db", marginBottom: 16 }}>Voter Alignment Guide</h2>
      <p style={{ fontSize: 15, color: "#4b5563", lineHeight: 1.7, marginBottom: 12 }}>
        This nonpartisan tool helps you discover which candidate for California Governor best aligns with your priorities.
      </p>
      <p style={{ fontSize: 14, color: "#6b7280", lineHeight: 1.7, marginBottom: 28 }}>
        You will allocate 100 points across 6 key issue areas, then answer {totalQs} policy questions. We will show you a ranked breakdown of all 7 candidates with a personalized explanation.
      </p>
      <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap", marginBottom: 28 }}>
        {ISSUES.map(i => <span key={i.id} style={{ background: "#eff6ff", color: "#1e40af", borderRadius: 20, padding: "4px 12px", fontSize: 13, fontWeight: 600 }}>{i.icon} {i.label}</span>)}
      </div>
      <button onClick={() => setScreen("priorities")} style={{
        padding: "14px 36px", background: "#1a56db", color: "#fff",
        border: "none", borderRadius: 10, fontSize: 17, fontWeight: 700, cursor: "pointer"
      }}>Get Started →</button>
    </div>
  );

  if (screen === "priorities") return (
    <div style={{ maxWidth: 560, margin: "0 auto", padding: "30px 20px" }}>
      <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 4 }}>Step 1: Your Priorities</h2>
      <p style={{ fontSize: 14, color: "#6b7280", marginBottom: 20 }}>Distribute 100 points across the issues that matter most to you.</p>
      {ISSUES.map(issue => (
        <PrioritySlider key={issue.id} issue={issue} value={weights[issue.id] || 0}
          onChange={v => handleWeightChange(issue.id, v)} remaining={remaining} />
      ))}
      <div style={{
        display: "flex", justifyContent: "space-between", alignItems: "center",
        background: totalPoints === 100 ? "#f0fdf4" : "#fff7ed",
        border: `1px solid ${totalPoints === 100 ? "#86efac" : "#fed7aa"}`,
        borderRadius: 10, padding: "10px 16px", marginBottom: 20
      }}>
        <span style={{ fontSize: 14, color: totalPoints === 100 ? "#166534" : "#92400e", fontWeight: 600 }}>
          {totalPoints === 100 ? "✓ 100 points allocated!" : `${totalPoints}/100 points used -- ${100 - totalPoints} remaining`}
        </span>
      </div>
      <button onClick={() => { if (totalPoints === 100) setScreen("questions"); }}
        disabled={totalPoints !== 100}
        style={{
          width: "100%", padding: "14px", background: totalPoints === 100 ? "#1a56db" : "#e5e7eb",
          color: totalPoints === 100 ? "#fff" : "#9ca3af",
          border: "none", borderRadius: 10, fontSize: 16, fontWeight: 700,
          cursor: totalPoints === 100 ? "pointer" : "not-allowed"
        }}>
        Next: Answer Policy Questions →
      </button>
    </div>
  );

  if (screen === "questions") return (
    <div style={{ maxWidth: 560, margin: "0 auto", padding: "30px 20px" }}>
      <div style={{ marginBottom: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#6b7280", marginBottom: 4 }}>
          <span>{currentIssue.icon} {currentIssue.label}</span>
          <span>Question {globalQIdx + 1} of {totalQs}</span>
        </div>
        <div style={{ height: 6, background: "#e5e7eb", borderRadius: 99, overflow: "hidden" }}>
          <div style={{ height: "100%", width: `${((globalQIdx + 1) / totalQs) * 100}%`, background: "#1a56db", transition: "width 0.4s" }} />
        </div>
      </div>

      <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 20, lineHeight: 1.4 }}>{currentQ.q}</h3>

      <div style={{ marginBottom: 20 }}>
        {currentQ.options.map((opt, i) => (
          <div key={i} onClick={() => setSelected(i)}
            style={{
              padding: "12px 16px", border: `2px solid ${selected === i ? "#1a56db" : "#e5e7eb"}`,
              background: selected === i ? "#eff6ff" : "#fff",
              borderRadius: 10, marginBottom: 8, cursor: "pointer",
              fontSize: 14, lineHeight: 1.5, transition: "all 0.15s",
              fontWeight: selected === i ? 600 : 400
            }}>
            <span style={{ marginRight: 8 }}>{selected === i ? "🔵" : "⚪"}</span>
            {opt.text}
          </div>
        ))}
      </div>

      <button onClick={handleNext} disabled={selected === null}
        style={{
          width: "100%", padding: "13px", background: selected !== null ? "#1a56db" : "#e5e7eb",
          color: selected !== null ? "#fff" : "#9ca3af",
          border: "none", borderRadius: 10, fontSize: 16, fontWeight: 700,
          cursor: selected !== null ? "pointer" : "not-allowed"
        }}>
        {globalQIdx === totalQs - 1 ? "See My Results →" : "Next Question →"}
      </button>
    </div>
  );

  if (screen === "results") return (
    <ResultsScreen weights={weights} answers={answers}
      onRestart={() => { setScreen("welcome"); setAnswers({}); setSelected(null); setCurrentIssueIdx(0); setCurrentQIdx(0); }} />
  );
}
