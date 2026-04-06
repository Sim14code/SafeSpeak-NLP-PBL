import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { AlertCircle, AlertTriangle, ShieldCheck, Info } from "lucide-react"

export interface AnalysisResult {
  risk: "low" | "medium" | "high";
  score: number;
  summary: string;
  flags: { text: string; reason: string }[];
  suggestions: string[];
}

// Helper to draw the half donut SVG
function HalfDonutMeter({ score, colorHex }: { score: number, colorHex: string }) {
  const radius = 35;
  const strokeWidth = 8;
  const cx = 50;
  const cy = 40; // Shifted up slightly inside the viewbox
  const circumference = 2 * Math.PI * radius;
  const halfCircumference = circumference / 2;
  // dashoffset dictates how much of the stroke is hidden
  const strokeDashoffset = halfCircumference - (score / 100) * halfCircumference;

  return (
    <div className="relative w-32 h-20 flex flex-col items-center justify-end -mt-2">
      <svg viewBox="0 0 100 50" className="w-full h-full overflow-visible">
        {/* Background Arc */}
        <circle
          cx={cx}
          cy={cy}
          r={radius}
          fill="none"
          stroke="#2d2c2a"
          strokeWidth={strokeWidth}
          strokeDasharray={`${halfCircumference} ${circumference}`}
          strokeLinecap="round"
          transform={`rotate(180 ${cx} ${cy})`}
        />
        {/* Foreground Arc */}
        <circle
          cx={cx}
          cy={cy}
          r={radius}
          fill="none"
          stroke={colorHex}
          strokeWidth={strokeWidth}
          strokeDasharray={`${halfCircumference} ${circumference}`}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          transform={`rotate(180 ${cx} ${cy})`}
          className="transition-all duration-1000 ease-out"
        />
      </svg>
      <div className="absolute inset-x-0 bottom-0 flex justify-center pb-0 translate-y-1">
        <span className="text-3xl font-['var(--font-playfair)'] font-bold text-[#ececec]">
          {score}
        </span>
      </div>
    </div>
  );
}

export function ResultCard({ result }: { result: AnalysisResult }) {
  const getRiskConfig = () => {
    switch (result.risk) {
      case "high":
        return {
          text: "High Risk",
          label: "SEVERE",
          icon: <AlertCircle className="w-5 h-5 text-red-500" />,
          colorHex: "#ef4444", // red-500
          tagBg: "bg-red-500/10",
          tagBorder: "border-red-500/20",
          tagText: "text-red-500",
          headerBorder: "border-b border-red-900/30",
          bgOverlay: "bg-red-950/10"
        }
      case "medium":
        return {
          text: "Medium Risk",
          label: "MILD",
          icon: <AlertTriangle className="w-5 h-5 text-amber-500" />,
          colorHex: "#f59e0b", // amber-500
          tagBg: "bg-amber-500/10",
          tagBorder: "border-amber-500/20",
          tagText: "text-amber-500",
          headerBorder: "border-b border-amber-900/30",
          bgOverlay: "bg-amber-950/10"
        }
      case "low":
      default:
        return {
          text: "Low Risk",
          label: "CASUAL",
          icon: <ShieldCheck className="w-5 h-5 text-emerald-500" />,
          colorHex: "#10b981", // emerald-500
          tagBg: "bg-emerald-500/10",
          tagBorder: "border-emerald-500/20",
          tagText: "text-emerald-500",
          headerBorder: "border-b border-emerald-900/30",
          bgOverlay: "bg-emerald-950/10"
        }
    }
  }

  const conf = getRiskConfig()

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        {/* Box 1: Half Donut Meter */}
        <Card className={`bg-[#242321] border-[#2d2c2a] shadow-sm flex flex-col items-center justify-center py-6 ${conf.bgOverlay}`}>
          <span className="text-xs text-[#a09f9d] mb-4 uppercase tracking-widest font-medium">Threat Score</span>
          <HalfDonutMeter score={result.score} colorHex={conf.colorHex} />
        </Card>

        {/* Box 2: Tag */}
        <Card className={`bg-[#242321] border-[#2d2c2a] shadow-sm flex flex-col items-center justify-center py-6 ${conf.bgOverlay}`}>
          <span className="text-xs text-[#a09f9d] mb-4 uppercase tracking-widest font-medium">Verdict</span>
          <div className={`px-5 py-2.5 rounded-lg border ${conf.tagBorder} ${conf.tagBg}`}>
            <span className={`font-['var(--font-playfair)'] font-bold text-xl tracking-wider ${conf.tagText}`}>
              {conf.label}
            </span>
          </div>
        </Card>
      </div>

      <Card className={`bg-[#242321] border-[#2d2c2a] shadow-sm overflow-hidden ${conf.bgOverlay}`}>
        <CardHeader className={`pb-3 pt-4 px-5 ${conf.headerBorder} bg-[#1c1b18]/50`}>
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm font-medium tracking-wide text-[#ececec]">Analysis Summary</CardTitle>
            <div className="flex items-center space-x-2 text-sm">
              {conf.icon}
              <span className="font-semibold text-[#ececec]">{conf.text}</span>
            </div>
          </div>
        </CardHeader>
        <CardContent className="px-5 py-4">
          <p className="text-sm text-[#d4d4d4] leading-relaxed font-light">{result.summary}</p>
        </CardContent>
      </Card>

      {result.flags.length > 0 && (
        <Card className="bg-[#242321] border-[#2d2c2a] shadow-sm">
          <CardHeader className="pb-3 pt-4 px-5 border-b border-[#2d2c2a] bg-[#1c1b18]/30">
            <CardTitle className="text-sm flex items-center space-x-2 text-[#ececec] font-medium tracking-wide">
              <Info className="w-4 h-4 text-[#a09f9d]" />
              <span>Flagged Messages</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 px-5 py-4">
            {result.flags.map((flag, idx) => (
              <div key={idx} className="bg-[#1c1b18] p-3 rounded text-sm border border-[#343331]">
                <div className="font-['var(--font-playfair)'] text-[#ececec] italic mb-1.5 break-words text-base">"{flag.text}"</div>
                <div className="text-[#a09f9d] text-xs font-light tracking-wide">— {flag.reason}</div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {result.suggestions && result.suggestions.length > 0 && (
        <Card className="bg-[#242321] border-[#2d2c2a] shadow-sm">
          <CardHeader className="pb-3 pt-4 px-5 border-b border-[#2d2c2a] bg-[#1c1b18]/30">
            <CardTitle className="text-sm tracking-wide text-[#ececec] font-medium">Recommended Actions</CardTitle>
          </CardHeader>
          <CardContent className="px-5 py-4">
            <ul className="list-disc pl-4 space-y-2 text-sm text-[#d4d4d4] font-light">
              {result.suggestions.map((suggestion, idx) => (
                <li key={idx} className="pl-1">{suggestion}</li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  )
}