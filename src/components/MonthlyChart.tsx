import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Rect, Text as SvgText } from 'react-native-svg';
import { useAppTheme } from '../theme';

interface MonthlyChartProps {
  data: { month: string; count: number }[];
}

const MONTH_LABELS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

const BAR_WIDTH = 28;
const BAR_GAP = 8;
const MAX_BAR_HEIGHT = 120;
const LABEL_AREA_HEIGHT = 20;
const TOP_PADDING = 20;

function formatMonthLabel(month: string): string {
  const parts = month.split('-');
  const monthIndex = parseInt(parts[1], 10) - 1;
  return MONTH_LABELS[monthIndex] ?? month;
}

export default function MonthlyChart({ data }: MonthlyChartProps) {
  const theme = useAppTheme();

  if (data.length === 0) return null;

  const maxCount = Math.max(...data.map((d) => d.count));
  const svgWidth = data.length * (BAR_WIDTH + BAR_GAP);
  const svgHeight = MAX_BAR_HEIGHT + LABEL_AREA_HEIGHT + TOP_PADDING;

  return (
    <View style={styles.container}>
      <Svg width={svgWidth} height={svgHeight}>
        {data.map((item, index) => {
          const x = index * (BAR_WIDTH + BAR_GAP);
          const barHeight = maxCount > 0 ? (item.count / maxCount) * MAX_BAR_HEIGHT : 0;
          const barY = TOP_PADDING + MAX_BAR_HEIGHT - barHeight;

          return (
            <React.Fragment key={item.month}>
              {item.count > 0 && (
                <SvgText
                  x={x + BAR_WIDTH / 2}
                  y={barY - 4}
                  fontSize={10}
                  fill={theme.colors.onSurfaceVariant}
                  textAnchor="middle"
                >
                  {item.count}
                </SvgText>
              )}
              <Rect
                x={x}
                y={barY}
                width={BAR_WIDTH}
                height={barHeight}
                rx={4}
                fill={theme.colors.secondary}
              />
              <SvgText
                x={x + BAR_WIDTH / 2}
                y={TOP_PADDING + MAX_BAR_HEIGHT + LABEL_AREA_HEIGHT - 4}
                fontSize={10}
                fill={theme.colors.onSurfaceVariant}
                textAnchor="middle"
              >
                {formatMonthLabel(item.month)}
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
