import { useState } from "react";
import { Play, RotateCcw } from "lucide-react";
import { GlassCard } from "@/components/common/GlassCard";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";

interface ControlProps {
  label: string;
  value: number;
  onChange: (v: number) => void;
  suffix?: string;
  max?: number;
}

function Control({ label, value, onChange, suffix, max = 100 }: ControlProps) {
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <label className="text-sm text-muted-foreground">{label}</label>
        <span className="text-sm font-medium gradient-text">{value}{suffix}</span>
      </div>
      <Slider value={[value]} max={max} step={1} onValueChange={(v) => onChange(v[0])} />
    </div>
  );
}

export function SimulationControls() {
  const [arrivals, setArrivals] = useState(60);
  const [emergency, setEmergency] = useState(40);
  const [doctors, setDoctors] = useState(80);
  const [beds, setBeds] = useState(70);
  const [running, setRunning] = useState(false);

  const reset = () => {
    setArrivals(60); setEmergency(40); setDoctors(80); setBeds(70); setRunning(false);
  };

  return (
    <GlassCard className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold font-display">Simulation Controls</h3>
        <p className="text-xs text-muted-foreground">Adjust parameters to run what-if scenarios</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Control label="Patient Arrival Rate" value={arrivals} onChange={setArrivals} suffix="/hr" />
        <Control label="Emergency Severity" value={emergency} onChange={setEmergency} suffix="%" />
        <Control label="Doctor Availability" value={doctors} onChange={setDoctors} suffix="%" />
        <Control label="Bed Availability" value={beds} onChange={setBeds} suffix="%" />
      </div>
      <div className="flex gap-3 pt-2">
        <Button
          onClick={() => setRunning(true)}
          className="flex-1 bg-gradient-to-r from-[oklch(0.78_0.16_195)] to-[oklch(0.68_0.19_285)] hover:opacity-90 text-primary-foreground border-0"
        >
          <Play className="h-4 w-4 mr-2" />
          {running ? "Running…" : "Run Simulation"}
        </Button>
        <Button onClick={reset} variant="outline" className="border-white/10 bg-white/5 hover:bg-white/10">
          <RotateCcw className="h-4 w-4 mr-2" />
          Reset
        </Button>
      </div>
    </GlassCard>
  );
}
