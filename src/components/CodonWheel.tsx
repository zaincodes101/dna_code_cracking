import { useState } from 'react';
import { Badge } from './ui/badge';

// Genetic code table mapping codons to amino acids
const GENETIC_CODE: Record<string, string> = {
  'UUU': 'Phe', 'UUC': 'Phe', 'UUA': 'Leu', 'UUG': 'Leu',
  'UCU': 'Ser', 'UCC': 'Ser', 'UCA': 'Ser', 'UCG': 'Ser',
  'UAU': 'Tyr', 'UAC': 'Tyr', 'UAA': 'STOP', 'UAG': 'STOP',
  'UGU': 'Cys', 'UGC': 'Cys', 'UGA': 'STOP', 'UGG': 'Trp',
  'CUU': 'Leu', 'CUC': 'Leu', 'CUA': 'Leu', 'CUG': 'Leu',
  'CCU': 'Pro', 'CCC': 'Pro', 'CCA': 'Pro', 'CCG': 'Pro',
  'CAU': 'His', 'CAC': 'His', 'CAA': 'Gln', 'CAG': 'Gln',
  'CGU': 'Arg', 'CGC': 'Arg', 'CGA': 'Arg', 'CGG': 'Arg',
  'AUU': 'Ile', 'AUC': 'Ile', 'AUA': 'Ile', 'AUG': 'Met',
  'ACU': 'Thr', 'ACC': 'Thr', 'ACA': 'Thr', 'ACG': 'Thr',
  'AAU': 'Asn', 'AAC': 'Asn', 'AAA': 'Lys', 'AAG': 'Lys',
  'AGU': 'Ser', 'AGC': 'Ser', 'AGA': 'Arg', 'AGG': 'Arg',
  'GUU': 'Val', 'GUC': 'Val', 'GUA': 'Val', 'GUG': 'Val',
  'GCU': 'Ala', 'GCC': 'Ala', 'GCA': 'Ala', 'GCG': 'Ala',
  'GAU': 'Asp', 'GAC': 'Asp', 'GAA': 'Glu', 'GAG': 'Glu',
  'GGU': 'Gly', 'GGC': 'Gly', 'GGA': 'Gly', 'GGG': 'Gly',
};

const AMINO_ACID_NAMES: Record<string, string> = {
  'Phe': 'Phenylalanine', 'Leu': 'Leucine', 'Ser': 'Serine', 'Tyr': 'Tyrosine',
  'Cys': 'Cysteine', 'STOP': 'Stop Codon', 'Trp': 'Tryptophan', 'Pro': 'Proline',
  'His': 'Histidine', 'Gln': 'Glutamine', 'Arg': 'Arginine', 'Ile': 'Isoleucine',
  'Met': 'Methionine', 'Thr': 'Threonine', 'Asn': 'Asparagine', 'Lys': 'Lysine',
  'Val': 'Valine', 'Ala': 'Alanine', 'Asp': 'Aspartic acid', 'Glu': 'Glutamic acid',
  'Gly': 'Glycine',
};

const BASES = ['U', 'C', 'A', 'G'];
const BASE_COLORS: Record<string, string> = {
  'U': '#ef4444',
  'C': '#3b82f6',
  'A': '#10b981',
  'G': '#f59e0b',
};

export function CodonWheel() {
  const [firstBase, setFirstBase] = useState<string | null>(null);
  const [secondBase, setSecondBase] = useState<string | null>(null);
  const [thirdBase, setThirdBase] = useState<string | null>(null);

  const centerX = 320;
  const centerY = 320;
  const innerRadius = 40;
  const firstRingInner = 80;
  const firstRingOuter = 140;
  const secondRingInner = 160;
  const secondRingOuter = 220;
  const thirdRingInner = 240;
  const thirdRingOuter = 290;
  const outerLabelRadius = 310;

  const handleFirstBaseClick = (base: string) => {
    if (firstBase === base) {
      setFirstBase(null);
      setSecondBase(null);
      setThirdBase(null);
    } else {
      setFirstBase(base);
      setSecondBase(null);
      setThirdBase(null);
    }
  };

  const handleSecondBaseClick = (base: string) => {
    if (!firstBase) return;
    if (secondBase === base) {
      setSecondBase(null);
      setThirdBase(null);
    } else {
      setSecondBase(base);
      setThirdBase(null);
    }
  };

  const handleThirdBaseClick = (base: string) => {
    if (!firstBase || !secondBase) return;
    if (thirdBase === base) {
      setThirdBase(null);
    } else {
      setThirdBase(base);
    }
  };

  const getCodon = () => {
    if (firstBase && secondBase && thirdBase) {
      return firstBase + secondBase + thirdBase;
    }
    return null;
  };

  const getAminoAcid = () => {
    const codon = getCodon();
    return codon ? GENETIC_CODE[codon] : null;
  };

  const createArc = (innerR: number, outerR: number, startAngle: number, endAngle: number) => {
    const start = startAngle * Math.PI / 180;
    const end = endAngle * Math.PI / 180;

    const x1 = centerX + innerR * Math.cos(start);
    const y1 = centerY + innerR * Math.sin(start);
    const x2 = centerX + outerR * Math.cos(start);
    const y2 = centerY + outerR * Math.sin(start);
    const x3 = centerX + outerR * Math.cos(end);
    const y3 = centerY + outerR * Math.sin(end);
    const x4 = centerX + innerR * Math.cos(end);
    const y4 = centerY + innerR * Math.sin(end);

    const largeArcFlag = endAngle - startAngle > 180 ? 1 : 0;

    return `M ${x1} ${y1} L ${x2} ${y2} A ${outerR} ${outerR} 0 ${largeArcFlag} 1 ${x3} ${y3} L ${x4} ${y4} A ${innerR} ${innerR} 0 ${largeArcFlag} 0 ${x1} ${y1}`;
  };

  const getTextPosition = (radius: number, angle: number) => {
    const rad = angle * Math.PI / 180;
    return {
      x: centerX + radius * Math.cos(rad),
      y: centerY + radius * Math.sin(rad),
    };
  };

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex gap-8 items-start">
        {/* Legend - moved to the side */}
        <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4 shadow-lg">
          <div className="text-xs mb-2">Base Colors:</div>
          <div className="flex flex-col gap-1">
            {BASES.map((base) => (
              <div key={base} className="flex items-center gap-2">
                <div
                  className="w-4 h-4 rounded-sm"
                  style={{ backgroundColor: BASE_COLORS[base] }}
                />
                <span className="text-xs">{
                  base === 'U' ? 'Uracil (U)' :
                  base === 'C' ? 'Cytosine (C)' :
                  base === 'A' ? 'Adenine (A)' :
                  'Guanine (G)'
                }</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <svg width="640" height="640" viewBox="0 0 640 640">
            {/* Center circle with first bases */}
            {BASES.map((base, i) => {
              const startAngle = (i * 90) - 90;
              const endAngle = ((i + 1) * 90) - 90;
              const midAngle = (startAngle + endAngle) / 2;
              const isSelected = firstBase === base;
              const pos = getTextPosition(innerRadius / 2, midAngle);

              return (
                <g key={`first-${base}`}>
                  <path
                    d={createArc(0, innerRadius, startAngle, endAngle)}
                    fill={isSelected ? BASE_COLORS[base] : '#e5e7eb'}
                    stroke="#fff"
                    strokeWidth="2"
                    onClick={() => handleFirstBaseClick(base)}
                    className="cursor-pointer transition-all hover:opacity-80"
                    style={{ transformOrigin: `${centerX}px ${centerY}px` }}
                  />
                  <text
                    x={pos.x}
                    y={pos.y}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className="pointer-events-none select-none"
                    fill={isSelected ? '#fff' : '#374151'}
                    fontSize="18"
                    fontWeight="bold"
                  >
                    {base}
                  </text>
                </g>
              );
            })}

            {/* First ring - second bases */}
            {BASES.map((firstB, i) => {
              const firstStartAngle = (i * 90) - 90;
              return BASES.map((secondB, j) => {
                const startAngle = firstStartAngle + (j * 22.5);
                const endAngle = startAngle + 22.5;
                const midAngle = (startAngle + endAngle) / 2;
                const isFirstSelected = firstBase === firstB;
                const isSelected = firstBase === firstB && secondBase === secondB;
                const pos = getTextPosition((firstRingInner + firstRingOuter) / 2, midAngle);

                return (
                  <g key={`second-${firstB}-${secondB}`}>
                    <path
                      d={createArc(firstRingInner, firstRingOuter, startAngle, endAngle)}
                      fill={isSelected ? BASE_COLORS[secondB] : isFirstSelected ? '#d1d5db' : '#f3f4f6'}
                      stroke="#fff"
                      strokeWidth="2"
                      onClick={() => handleSecondBaseClick(secondB)}
                      className={isFirstSelected ? "cursor-pointer transition-all hover:opacity-80" : ""}
                      opacity={isFirstSelected ? 1 : 0.5}
                    />
                    <text
                      x={pos.x}
                      y={pos.y}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      className="pointer-events-none select-none"
                      fill={isSelected ? '#fff' : '#374151'}
                      fontSize="14"
                      fontWeight={isSelected ? 'bold' : 'normal'}
                    >
                      {secondB}
                    </text>
                  </g>
                );
              });
            })}

            {/* Second ring - third bases */}
            {BASES.map((firstB, i) => {
              const firstStartAngle = (i * 90) - 90;
              return BASES.map((secondB, j) => {
                const secondStartAngle = firstStartAngle + (j * 22.5);
                return BASES.map((thirdB, k) => {
                  const startAngle = secondStartAngle + (k * 5.625);
                  const endAngle = startAngle + 5.625;
                  const midAngle = (startAngle + endAngle) / 2;
                  const isFirstSelected = firstBase === firstB;
                  const isSecondSelected = firstBase === firstB && secondBase === secondB;
                  const isSelected = firstBase === firstB && secondBase === secondB && thirdBase === thirdB;
                  const pos = getTextPosition((thirdRingInner + thirdRingOuter) / 2, midAngle);

                  const codon = firstB + secondB + thirdB;
                  const aminoAcid = GENETIC_CODE[codon];

                  return (
                    <g key={`third-${firstB}-${secondB}-${thirdB}`}>
                      <path
                        d={createArc(thirdRingInner, thirdRingOuter, startAngle, endAngle)}
                        fill={isSelected ? BASE_COLORS[thirdB] : isSecondSelected ? '#d1d5db' : '#f3f4f6'}
                        stroke="#fff"
                        strokeWidth="2"
                        onClick={() => handleThirdBaseClick(thirdB)}
                        className={isSecondSelected ? "cursor-pointer transition-all hover:opacity-80" : ""}
                        opacity={isSecondSelected ? 1 : 0.3}
                      />
                      <text
                        x={pos.x}
                        y={pos.y}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        className="pointer-events-none select-none"
                        fill={isSelected ? '#fff' : '#6b7280'}
                        fontSize="10"
                        fontWeight={isSelected ? 'bold' : 'normal'}
                      >
                        {thirdB}
                      </text>
                    </g>
                  );
                });
              });
            })}

            {/* Amino acid labels in outer ring */}
            {BASES.map((firstB, i) => {
              const firstStartAngle = (i * 90) - 90;
              return BASES.map((secondB, j) => {
                const secondStartAngle = firstStartAngle + (j * 22.5);
                return BASES.map((thirdB, k) => {
                  const startAngle = secondStartAngle + (k * 5.625);
                  const endAngle = startAngle + 5.625;
                  const midAngle = (startAngle + endAngle) / 2;
                  const pos = getTextPosition(outerLabelRadius, midAngle);

                  const codon = firstB + secondB + thirdB;
                  const aminoAcid = GENETIC_CODE[codon];
                  const isSelected = firstBase === firstB && secondBase === secondB && thirdBase === thirdB;

                  return (
                    <text
                      key={`aa-${firstB}-${secondB}-${thirdB}`}
                      x={pos.x}
                      y={pos.y}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      className="pointer-events-none select-none"
                      fill={isSelected ? '#1f2937' : '#9ca3af'}
                      fontSize={isSelected ? '13' : '10'}
                      fontWeight={isSelected ? 'bold' : 'normal'}
                    >
                      {aminoAcid}
                    </text>
                  );
                });
              });
            })}
          </svg>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
        <div className="space-y-4">
          <div>
            <div className="text-sm text-gray-600 mb-2">Selection Progress:</div>
            <div className="flex gap-2 items-center">
              <Badge variant={firstBase ? 'default' : 'outline'} className="text-lg px-4 py-2">
                1st: {firstBase || '?'}
              </Badge>
              <span className="text-gray-400">→</span>
              <Badge variant={secondBase ? 'default' : 'outline'} className="text-lg px-4 py-2">
                2nd: {secondBase || '?'}
              </Badge>
              <span className="text-gray-400">→</span>
              <Badge variant={thirdBase ? 'default' : 'outline'} className="text-lg px-4 py-2">
                3rd: {thirdBase || '?'}
              </Badge>
            </div>
          </div>

          {getCodon() && (
            <div className="pt-4 border-t">
              <div className="text-sm text-gray-600 mb-2">Result:</div>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-mono">{getCodon()}</div>
                  <div className="text-sm text-gray-500">Codon</div>
                </div>
                <div className="text-right">
                  <div className="text-2xl">{getAminoAcid()}</div>
                  <div className="text-sm text-gray-500">
                    {getAminoAcid() && AMINO_ACID_NAMES[getAminoAcid()!]}
                  </div>
                </div>
              </div>
            </div>
          )}

          {!firstBase && (
            <div className="text-sm text-gray-500 text-center py-2">
              Click on a base in the center to start
            </div>
          )}
          {firstBase && !secondBase && (
            <div className="text-sm text-gray-500 text-center py-2">
              Now select the second base from the first ring
            </div>
          )}
          {firstBase && secondBase && !thirdBase && (
            <div className="text-sm text-gray-500 text-center py-2">
              Finally, select the third base from the outer ring
            </div>
          )}
        </div>
      </div>
    </div>
  );
}