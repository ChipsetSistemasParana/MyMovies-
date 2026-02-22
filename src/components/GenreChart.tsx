import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Rect, Text as SvgText } from 'react-native-svg';
import { useAppTheme } from '../theme';

interface GenreChartProps {
  data: { genre: string; count: number }[];
}

const BAR_HEIGHT = 24;
const ROW_GAP = 8;
const LABEL_WIDTH = 100;
const CHART_RIGHT_PADDING = 40;

export default function GenreChart({ data }: GenreChartProps) {
  const theme = useAppTheme();

  if (data.length === 0) return null;

  const maxCount = Math.max(...data.map((d) => d.count));
  const chartWidth = 300;
  const barAreaWidth = chartWidth - LABEL_WIDTH - CHART_RIGHT_PADDING;
  const svgHeight = data.length * (BAR_HEIGHT + ROW_GAP);

  return (
    <View style={styles.container}>
      <Svg width={chartWidth} height={svgHeight}>
        {data.map((item, index) => {
          const y = index * (BAR_HEIGHT + ROW_GAP);
          const barWidth = maxCount > 0 ? (item.count / maxCount) * barAreaWidth : 0;

          return (
            <React.Fragment key={item.genre}>
              <SvgText
                x={LABEL_WIDTH - 8}
                y={y + BAR_HEIGHT / 2 + 4}
                fontSize={12}
                fill={theme.colors.onSurface}
                textAnchor="end"
              >
                {item.genre}
              </SvgText>
              <Rect
                x={LABEL_WIDTH}
                y={y}
                width={barWidth}
                height={BAR_HEIGHT}
                rx={4}
                fill={theme.colors.primary}
              />
              <SvgText
                x={LABEL_WIDTH + barWidth + 6}
                y={y + BAR_HEIGHT / 2 + 4}
                fontSize={12}
                fill={theme.colors.onSurfaceVariant}
              >
                {item.count}
              </SvgText>
            </React.Fragment>
          );
        })}
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: 8,
  },
});
