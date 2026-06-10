import { Circle, G, Line, Path, Rect, Svg } from 'react-native-svg';

type Props = {
  width?: number;
  height?: number;
  stroke?: string;
};

export function ToolIllustration({
  width = 320,
  height = 130,
  stroke = '#1A1A1A',
}: Props) {
  const sw = 1.6;
  return (
    <Svg width={width} height={height} viewBox="0 0 320 130" fill="none">
      <G stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" fill="none">
        {/* Scissors */}
        <G>
          <Circle cx="22" cy="80" r="10" />
          <Circle cx="22" cy="105" r="10" />
          <Line x1="30" y1="74" x2="70" y2="30" />
          <Line x1="30" y1="111" x2="70" y2="100" />
          <Line x1="30" y1="111" x2="50" y2="65" />
          <Line x1="30" y1="74" x2="50" y2="65" />
        </G>

        {/* Stopwatch */}
        <G>
          <Circle cx="100" cy="78" r="28" />
          <Line x1="100" y1="46" x2="100" y2="40" />
          <Line x1="92" y1="40" x2="108" y2="40" />
          <Line x1="100" y1="78" x2="100" y2="56" />
          <Line x1="100" y1="78" x2="116" y2="86" />
          <Circle cx="100" cy="78" r="1.5" fill={stroke} />
        </G>

        {/* Hammer */}
        <G>
          <Path d="M150 35 L182 35 L188 50 L182 65 L150 65 Z" />
          <Line x1="170" y1="65" x2="170" y2="118" />
          <Path d="M165 118 L175 118" />
        </G>

        {/* Ruler */}
        <G>
          <Rect x="208" y="38" width="20" height="80" rx="2" />
          <Line x1="208" y1="50" x2="216" y2="50" />
          <Line x1="208" y1="62" x2="216" y2="62" />
          <Line x1="208" y1="74" x2="220" y2="74" />
          <Line x1="208" y1="86" x2="216" y2="86" />
          <Line x1="208" y1="98" x2="216" y2="98" />
          <Line x1="208" y1="110" x2="220" y2="110" />
        </G>

        {/* Magnifier */}
        <G>
          <Circle cx="278" cy="68" r="24" />
          <Line x1="295" y1="86" x2="312" y2="110" />
          <Path d="M308 106 L316 114" />
        </G>
      </G>
    </Svg>
  );
}
