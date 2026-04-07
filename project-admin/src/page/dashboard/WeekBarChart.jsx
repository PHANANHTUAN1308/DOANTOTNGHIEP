import { useEffect, useState } from 'react';
import { useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import ReactApexChart from 'react-apexcharts';

const barChartOptions = {
  chart: { type: 'bar', height: 365, toolbar: { show: false } },
  plotOptions: { bar: { columnWidth: '45%', borderRadius: 4 } },
  dataLabels: { enabled: false },
  xaxis: {
    categories: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'],
    axisBorder: { show: false },
    axisTicks: { show: false }
  },
  yaxis: { show: false },
  grid: { show: false }
};

const WeekBarChart = ({ weekSalesData }) => {
  const theme = useTheme();
  const { primary, secondary } = theme.palette.text;
  const info = theme.palette.info.light;

  const [options, setOptions] = useState(barChartOptions);

  useEffect(() => {
    // Calculate next Monday at midnight
    const nextMonday = new Date();
    nextMonday.setDate(nextMonday.getDate() + ((1 + 7 - nextMonday.getDay()) % 7)); // Next Monday
    nextMonday.setHours(0, 0, 0, 0); // Midnight

    // Calculate time until next Monday midnight
    const now = new Date();
    let timeUntilRefresh = nextMonday.getTime() - now.getTime();
    if (timeUntilRefresh < 0) {
      timeUntilRefresh += 7 * 24 * 60 * 60 * 1000; // Add a week if we're already past Monday
    }

    // Set interval to refresh data at next Monday midnight
    const interval = setInterval(() => {
      const currentTime = new Date();
      if (currentTime >= nextMonday) {
        // Perform data refresh action here
        console.log('Refreshing data at Monday midnight...');
        // Example: Call a function to fetch new data
        // fetchData();
        
        // Reset next Monday for the next cycle
        nextMonday.setDate(nextMonday.getDate() + 7);
      }
    }, timeUntilRefresh);

    // Clean up interval on component unmount
    return () => clearInterval(interval);
  }, [primary, info, secondary]);

  useEffect(() => {
    // Update options whenever theme colors change
    setOptions(prevState => ({
      ...prevState,
      colors: [info],
      xaxis: {
        labels: {
          style: {
            colors: new Array(7).fill(secondary)
          }
        }
      }
    }));
  }, [primary, info, secondary]);

  const series = [{ data: weekSalesData }];

  return (
    <Box id="chart" sx={{ bgcolor: 'transparent' }}>
      <ReactApexChart options={options} series={series} type="bar" height={365} />
    </Box>
  );
};

export default WeekBarChart;
