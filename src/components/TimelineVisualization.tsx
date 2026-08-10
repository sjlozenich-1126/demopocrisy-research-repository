import React, { useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  Cell
} from 'recharts';
import { Clock, AlertCircle, Info, ChevronRight, Scale } from 'lucide-react';

export interface TimelineDataPoint {
  id: string;
  caseNumber: string;
  shortTitle: string;
  custodialDays: number;
  proceduralStagnationDays: number;
  totalDays: number;
  bottleneckType: string;
  dates: string;
  status: string;
}

export const TIMELINE_DATA: TimelineDataPoint[] = [
  {
    id: "658931",
    caseNumber: "658931",
    shortTitle: "No Complaint Filed",
    custodialDays: 1,
    proceduralStagnationDays: 0,
    totalDays: 1,
    bottleneckType: "Unfiled Complaint Post-Arrest",
    dates: "March 7–8, 2021",
    status: "Dismissed Day 1"
  },
  {
    id: "658959",
    caseNumber: "658959",
    shortTitle: "Harborview Hold",
    custodialDays: 36, // 14 days jail + 22 days hospital
    proceduralStagnationDays: 12,
    totalDays: 48,
    bottleneckType: "Undocumented Medical Transfer",
    dates: "March 10–April 15, 2021",
    status: "Dismissed / 22-Day Hold"
  },
  {
    id: "660121",
    caseNumber: "660121",
    shortTitle: "Database Misclass",
    custodialDays: 2,
    proceduralStagnationDays: 30,
    totalDays: 32,
    bottleneckType: "Expired Order Database Sync Error",
    dates: "May 15–17, 2021",
    status: "Unexecuted Deferral"
  },
  {
    id: "21-1-04347-2",
    caseNumber: "21-1-04347-2",
    shortTitle: "Felony Cyberstalking",
    custodialDays: 167,
    proceduralStagnationDays: 1450,
    totalDays: 1617,
    bottleneckType: "Restoration Order Without Counsel",
    dates: "July 2021–Feb 2026",
    status: "Competency Restored Feb 2026"
  },
  {
    id: "22-1-04242-3",
    caseNumber: "22-1-04242-3",
    shortTitle: "Governor Threat Allegation",
    custodialDays: 268,
    proceduralStagnationDays: 1100,
    totalDays: 1368,
    bottleneckType: "Missing Voicemail Discovery",
    dates: "August 2022–Pending",
    status: "Pretrial Stagnation"
  },
  {
    id: "664676",
    caseNumber: "664676",
    shortTitle: "Roommate Consent Arrest",
    custodialDays: 1,
    proceduralStagnationDays: 90,
    totalDays: 91,
    bottleneckType: "No Complaint Filed / Arraignment Stricken",
    dates: "March 30–31, 2022",
    status: "Dismissed Overnight"
  },
  {
    id: "SCIDpda-2026",
    caseNumber: "SCIDpda-2026",
    shortTitle: "Bush Hotel Eviction",
    custodialDays: 0,
    proceduralStagnationDays: 176,
    totalDays: 176,
    bottleneckType: "Third-Party Settlement Blocked",
    dates: "July 2025–Jan 2026",
    status: "Judgment Satisfied"
  },
  {
    id: "26-2-01443-4",
    caseNumber: "26-2-01443-4",
    shortTitle: "Majorat Quiet Title",
    custodialDays: 0,
    proceduralStagnationDays: 210,
    totalDays: 210,
    bottleneckType: "Quasi-Gov Immunity Challenge",
    dates: "Filed Jan 8, 2026",
    status: "Pending Civil Audit"
  }
];

interface TimelineVisualizationProps {
  selectedCaseId: string;
  onSelectCase: (caseId: string) => void;
}

export const TimelineVisualization: React.FC<TimelineVisualizationProps> = ({
  selectedCaseId,
  onSelectCase
}) => {
  const [metricMode, setMetricMode] = useState<'stacked' | 'custodial' | 'stagnation'>('stacked');

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data: TimelineDataPoint = payload[0].payload;
      return (
        <div className="bg-white border border-[#1A1A1A] p-4 shadow-sm max-w-sm font-sans text-xs space-y-2">
          <div className="flex items-center justify-between border-b border-[#E5E3DF] pb-2">
            <span className="font-mono font-bold text-[#1A1A1A]">{data.caseNumber}</span>
            <span className="text-[10px] text-[#8C8A84] font-mono">{data.dates}</span>
          </div>
          <h4 className="font-serif font-semibold text-sm text-[#1A1A1A]">{data.shortTitle}</h4>
          <div className="space-y-1 text-[#55534E]">
            <div className="flex justify-between">
              <span>Custodial Detention / Hold:</span>
              <strong className="text-[#1A1A1A] font-mono">{data.custodialDays} days</strong>
            </div>
            <div className="flex justify-between">
              <span>Procedural Limbo / Stagnation:</span>
              <strong className="text-[#1A1A1A] font-mono">{data.proceduralStagnationDays} days</strong>
            </div>
            <div className="flex justify-between pt-1 border-t border-[#E5E3DF]">
              <span>Total Span Metric:</span>
              <strong className="text-[#1A1A1A] font-mono">{data.totalDays} days</strong>
            </div>
          </div>
          <div className="bg-[#F1EFEC] p-2 border border-[#E5E3DF] mt-2 text-[10px]">
            <span className="text-[#8C8A84] uppercase font-bold block mb-0.5">Primary Bottleneck:</span>
            <span className="text-[#1A1A1A] font-medium">{data.bottleneckType}</span>
          </div>
          <p className="text-[9px] text-[#8C8A84] italic pt-1 text-right">Click bar to focus in Case Matrix</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-[#F9F8F6] border border-[#E5E3DF] p-6 space-y-6">
      {/* Top Controls Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E5E3DF] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#1A1A1A]" />
            <h3 className="text-xs uppercase tracking-[0.2em] font-bold text-[#1A1A1A]">
              Horizontal Arrest-to-Prosecution Duration Timeline
            </h3>
          </div>
          <p className="text-xs text-[#55534E] mt-0.5">
            Quantifying custodial detention windows vs. administrative/procedural stagnation delays across cases.
          </p>
        </div>

        {/* Mode Selector */}
        <div className="flex gap-2">
          <button
            onClick={() => setMetricMode('stacked')}
            className={`px-3 py-1.5 text-[11px] font-mono uppercase font-semibold transition-all ${
              metricMode === 'stacked'
                ? 'bg-[#1A1A1A] text-white'
                : 'bg-[#F1EFEC] text-[#55534E] hover:text-[#1A1A1A] border border-[#E5E3DF]'
            }`}
          >
            Stacked View
          </button>
          <button
            onClick={() => setMetricMode('custodial')}
            className={`px-3 py-1.5 text-[11px] font-mono uppercase font-semibold transition-all ${
              metricMode === 'custodial'
                ? 'bg-[#1A1A1A] text-white'
                : 'bg-[#F1EFEC] text-[#55534E] hover:text-[#1A1A1A] border border-[#E5E3DF]'
            }`}
          >
            Custodial Days
          </button>
          <button
            onClick={() => setMetricMode('stagnation')}
            className={`px-3 py-1.5 text-[11px] font-mono uppercase font-semibold transition-all ${
              metricMode === 'stagnation'
                ? 'bg-[#1A1A1A] text-white'
                : 'bg-[#F1EFEC] text-[#55534E] hover:text-[#1A1A1A] border border-[#E5E3DF]'
            }`}
          >
            Procedural Limbo
          </button>
        </div>
      </div>

      {/* Recharts Chart Container */}
      <div className="h-[360px] w-full pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            layout="vertical"
            data={TIMELINE_DATA}
            margin={{ top: 10, right: 30, left: 90, bottom: 20 }}
            onClick={(state: any) => {
              if (state && state.activePayload && state.activePayload.length) {
                const caseId = state.activePayload[0].payload.id;
                onSelectCase(caseId);
              }
            }}
          >
            <XAxis
              type="number"
              tick={{ fontSize: 10, fill: '#8C8A84', fontFamily: 'monospace' }}
              axisLine={{ stroke: '#E5E3DF' }}
              tickLine={{ stroke: '#E5E3DF' }}
              unit=" days"
            />
            <YAxis
              type="category"
              dataKey="caseNumber"
              tick={{ fontSize: 11, fill: '#1A1A1A', fontFamily: 'monospace', fontWeight: 'bold' }}
              axisLine={{ stroke: '#E5E3DF' }}
              tickLine={{ stroke: '#E5E3DF' }}
              width={100}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: '#F1EFEC', opacity: 0.6 }} />
            <Legend
              wrapperStyle={{ paddingTop: '12px', fontSize: '11px', fontFamily: 'monospace' }}
            />

            {(metricMode === 'stacked' || metricMode === 'custodial') && (
              <Bar
                dataKey="custodialDays"
                name="Custodial Detention / Hold (Days)"
                stackId="a"
                fill="#1A1A1A"
                cursor="pointer"
              >
                {TIMELINE_DATA.map((entry) => (
                  <Cell
                    key={`custodial-${entry.id}`}
                    fill={entry.id === selectedCaseId ? '#1A1A1A' : '#55534E'}
                    stroke={entry.id === selectedCaseId ? '#000000' : 'none'}
                    strokeWidth={2}
                  />
                ))}
              </Bar>
            )}

            {(metricMode === 'stacked' || metricMode === 'stagnation') && (
              <Bar
                dataKey="proceduralStagnationDays"
                name="Procedural Stagnation / Limbo (Days)"
                stackId="a"
                fill="#8C8A84"
                cursor="pointer"
              >
                {TIMELINE_DATA.map((entry) => (
                  <Cell
                    key={`stagnation-${entry.id}`}
                    fill={entry.id === selectedCaseId ? '#8C8A84' : '#DCDAD7'}
                    stroke={entry.id === selectedCaseId ? '#1A1A1A' : 'none'}
                    strokeWidth={1.5}
                  />
                ))}
              </Bar>
            )}
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Interactive Legend & Guidance */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-[#E5E3DF] pt-4 text-xs text-[#55534E]">
        <div className="flex items-start gap-2 bg-white p-3 border border-[#E5E3DF]">
          <span className="w-3 h-3 bg-[#1A1A1A] shrink-0 mt-0.5"></span>
          <div>
            <span className="font-bold text-[#1A1A1A] block font-mono">Custodial Detention</span>
            Includes jail bookings, involuntary hospital detentions, and restoration holds.
          </div>
        </div>
        <div className="flex items-start gap-2 bg-white p-3 border border-[#E5E3DF]">
          <span className="w-3 h-3 bg-[#8C8A84] shrink-0 mt-0.5"></span>
          <div>
            <span className="font-bold text-[#1A1A1A] block font-mono">Procedural Stagnation</span>
            Unfiled complaint delays, pre-signed restoration orders, and missing discovery continuances.
          </div>
        </div>
        <div className="flex items-start gap-2 bg-[#F1EFEC] p-3 border border-[#DCDAD7] text-[11px]">
          <Info className="w-4 h-4 text-[#8C8A84] shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-[#1A1A1A] block">Interactive Feature</span>
            Clicking any bar selects the corresponding case in the audit matrix below.
          </div>
        </div>
      </div>
    </div>
  );
};
