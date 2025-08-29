import { Line } from '@ant-design/plots';
import React from 'react';

type Props = {
    data: { month: string; value: number; type: string }[]
}

const LineGraph = ({ data }: Props) => {

  const config = {
    data,
   xField: 'month',
    yField: 'value',
    seriesField: 'type',
    interaction: {
      tooltip: {
        marker: false,
      },
    },
    style: {
      lineWidth: 1,
      stroke: 'darkgreen'
    },
    area: {
      style: {
        // fill: 'linear-gradient(-90deg, white 0%, #88BDCA00 100%)',
        fillOpacity: 0.2, // adjust transparency
      }
    },
    color: ['#008080', '#6666FF'], // custom colors for lines
  };

  return <Line {...config} />;
};

export default LineGraph