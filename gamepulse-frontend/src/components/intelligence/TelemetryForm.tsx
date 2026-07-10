import {
  Activity,
  Cpu,
  Gamepad2,
  Shield,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";

import type { IntelligenceFormData } from "@/types/intelligence/form";

interface TelemetryFormProps {
  formData: IntelligenceFormData;
  onChange: (data: IntelligenceFormData) => void;
  disabled?: boolean;
}

/* ── Type helpers ────────────────────────────────────────────────────────── */

type StringField = "region" | "age_group" | "device_tier" | "player_type";
type NumberField = keyof Omit<IntelligenceFormData, StringField>;

/* ── Small reusable layout components ───────────────────────────────────── */

function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
      {children}
    </p>
  );
}

function FormField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <FieldLabel>{label}</FieldLabel>
      {children}
    </div>
  );
}

function SectionHeader({ icon: Icon, title }: { icon: LucideIcon; title: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="flex size-7 items-center justify-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/20">
        <Icon className="size-3.5" />
      </span>
      <p className="text-sm font-semibold text-foreground">{title}</p>
    </div>
  );
}

function FieldGrid({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {children}
    </div>
  );
}

const INPUT_CLASS = "h-9 bg-input/50 text-sm placeholder:text-muted-foreground";
const TRIGGER_CLASS = "h-9 bg-input/50 text-sm";

/* ── Main component ──────────────────────────────────────────────────────── */

export default function TelemetryForm({ formData, onChange, disabled = false }: TelemetryFormProps) {
  const setString = (field: StringField) => (value: string) =>
    onChange({ ...formData, [field]: value });

  const setNumber = (field: NumberField) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const parsed = parseFloat(e.target.value);
    onChange({ ...formData, [field]: isNaN(parsed) ? 0 : parsed });
  };

  return (
    <Card className="bg-card/60 backdrop-blur-xl">
      <CardContent className="flex flex-col gap-6">

        {/* ── Section 1: Player Information ───────────────────────────── */}
        <div className="flex flex-col gap-4">
          <SectionHeader icon={Shield} title="Player Information" />
          <FieldGrid>
            <FormField label="Region">
              <Select value={formData.region} onValueChange={setString("region")} disabled={disabled}>
                <SelectTrigger className={TRIGGER_CLASS}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {["APAC", "EU", "LATAM", "MEA", "NA"].map((r) => (
                    <SelectItem key={r} value={r}>{r}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FormField>

            <FormField label="Age Group">
              <Select value={formData.age_group} onValueChange={setString("age_group")} disabled={disabled}>
                <SelectTrigger className={TRIGGER_CLASS}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {["18-24", "25-34", "35-44", "45+"].map((a) => (
                    <SelectItem key={a} value={a}>{a}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FormField>

            <FormField label="Player Type">
              <Select value={formData.player_type} onValueChange={setString("player_type")} disabled={disabled}>
                <SelectTrigger className={TRIGGER_CLASS}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {["Casual", "Competitive", "Hardcore", "Returning", "Social"].map((t) => (
                    <SelectItem key={t} value={t}>{t}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FormField>

            <FormField label="Device Tier">
              <Select value={formData.device_tier} onValueChange={setString("device_tier")} disabled={disabled}>
                <SelectTrigger className={TRIGGER_CLASS}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {["High", "Mid", "Low"].map((d) => (
                    <SelectItem key={d} value={d}>{d}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FormField>

            <FormField label="Account Age (days)">
              <Input
                type="number"
                min={0}
                step={1}
                value={formData.account_age_days}
                onChange={setNumber("account_age_days")}
                disabled={disabled}
                className={INPUT_CLASS}
              />
            </FormField>
          </FieldGrid>
        </div>

        <Separator className="bg-white/10" />

        {/* ── Section 2: Gameplay Statistics ──────────────────────────── */}
        <div className="flex flex-col gap-4">
          <SectionHeader icon={Gamepad2} title="Gameplay Statistics" />
          <FieldGrid>
            <FormField label="Skill Rating">
              <Input
                type="number"
                min={0}
                step={1}
                value={formData.skill_rating}
                onChange={setNumber("skill_rating")}
                disabled={disabled}
                className={INPUT_CLASS}
              />
            </FormField>

            <FormField label="Avg Kills / Session">
              <Input
                type="number"
                min={0}
                step={0.1}
                value={formData.avg_kills}
                onChange={setNumber("avg_kills")}
                disabled={disabled}
                className={INPUT_CLASS}
              />
            </FormField>

            <FormField label="Avg Deaths / Session">
              <Input
                type="number"
                min={0}
                step={0.1}
                value={formData.avg_deaths}
                onChange={setNumber("avg_deaths")}
                disabled={disabled}
                className={INPUT_CLASS}
              />
            </FormField>

            <FormField label="Avg Assists / Session">
              <Input
                type="number"
                min={0}
                step={0.1}
                value={formData.avg_assists}
                onChange={setNumber("avg_assists")}
                disabled={disabled}
                className={INPUT_CLASS}
              />
            </FormField>

            <FormField label="Win Rate (0 – 1)">
              <Input
                type="number"
                min={0}
                max={1}
                step={0.01}
                value={formData.win_rate}
                onChange={setNumber("win_rate")}
                disabled={disabled}
                className={INPUT_CLASS}
              />
            </FormField>
          </FieldGrid>
        </div>

        <Separator className="bg-white/10" />

        {/* ── Section 3: Session Statistics ───────────────────────────── */}
        <div className="flex flex-col gap-4">
          <SectionHeader icon={Activity} title="Session Statistics" />
          <FieldGrid>
            <FormField label="Total Sessions">
              <Input
                type="number"
                min={0}
                step={1}
                value={formData.total_sessions}
                onChange={setNumber("total_sessions")}
                disabled={disabled}
                className={INPUT_CLASS}
              />
            </FormField>

            <FormField label="Avg Session Duration (min)">
              <Input
                type="number"
                min={0}
                step={1}
                value={formData.avg_session_duration}
                onChange={setNumber("avg_session_duration")}
                disabled={disabled}
                className={INPUT_CLASS}
              />
            </FormField>

            <FormField label="Avg Matches / Session">
              <Input
                type="number"
                min={0}
                step={0.1}
                value={formData.avg_matches_per_session}
                onChange={setNumber("avg_matches_per_session")}
                disabled={disabled}
                className={INPUT_CLASS}
              />
            </FormField>
          </FieldGrid>
        </div>

        <Separator className="bg-white/10" />

        {/* ── Section 4: Device & Performance ─────────────────────────── */}
        <div className="flex flex-col gap-4">
          <SectionHeader icon={Cpu} title="Device &amp; Performance" />
          <FieldGrid>
            <FormField label="Avg FPS">
              <Input
                type="number"
                min={0}
                step={1}
                value={formData.avg_fps}
                onChange={setNumber("avg_fps")}
                disabled={disabled}
                className={INPUT_CLASS}
              />
            </FormField>

            <FormField label="Avg Ping (ms)">
              <Input
                type="number"
                min={0}
                step={1}
                value={formData.avg_ping}
                onChange={setNumber("avg_ping")}
                disabled={disabled}
                className={INPUT_CLASS}
              />
            </FormField>

            <FormField label="Avg Crashes / Session">
              <Input
                type="number"
                min={0}
                step={0.1}
                value={formData.avg_crashes}
                onChange={setNumber("avg_crashes")}
                disabled={disabled}
                className={INPUT_CLASS}
              />
            </FormField>
          </FieldGrid>
        </div>

        <Separator className="bg-white/10" />

        {/* ── Section 5: Social Activity ───────────────────────────────── */}
        <div className="flex flex-col gap-4">
          <SectionHeader icon={Users} title="Social Activity" />
          <FieldGrid>
            <FormField label="Avg Friends Online">
              <Input
                type="number"
                min={0}
                step={1}
                value={formData.avg_friends_online}
                onChange={setNumber("avg_friends_online")}
                disabled={disabled}
                className={INPUT_CLASS}
              />
            </FormField>

            <FormField label="Avg Party Matches / Session">
              <Input
                type="number"
                min={0}
                step={0.1}
                value={formData.avg_party_matches}
                onChange={setNumber("avg_party_matches")}
                disabled={disabled}
                className={INPUT_CLASS}
              />
            </FormField>

            <FormField label="Avg Guild Activity">
              <Input
                type="number"
                min={0}
                step={1}
                value={formData.avg_guild_activity}
                onChange={setNumber("avg_guild_activity")}
                disabled={disabled}
                className={INPUT_CLASS}
              />
            </FormField>
          </FieldGrid>
        </div>

        {/* Extra bottom padding so the card breathes */}
        <div />
      </CardContent>
    </Card>
  );
}
