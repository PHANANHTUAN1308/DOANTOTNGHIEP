import httpAxios from '../httpAxios';

const chartservice = {
  getChartData: () => {
    return httpAxios.get('/get-chart-data');
  }
};

export default chartservice;
