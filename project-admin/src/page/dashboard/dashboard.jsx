import React, { useEffect, useState } from 'react';
import {
  Avatar,
  Box,
  Breadcrumbs,
  Grid,
  List,
  ListItemAvatar,
  ListItemButton,
  ListItemSecondaryAction,
  ListItemText,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import { Link, useLocation } from 'react-router-dom';
import AnalyticEcommerce from '../../components/AnalyticEcommerce';
import MainCard from '../../components/MainCard';
import { GiftOutlined } from '@ant-design/icons';
import { format, isSameMonth } from 'date-fns';
import { styled } from '@mui/material/styles';
import WeekBarChart from './WeekBarChart';
import { DataGrid } from '@mui/x-data-grid';
import orderservice from '../../service/OrderService';
import userservice from '../../service/UserSevice';
import postservice from '../../service/PostService';

const Dashboard = () => {
  const avatarSX = {
    width: 36,
    height: 36,
    fontSize: '1rem',
  };

  const actionSX = {
    mt: 0.75,
    ml: 1,
    top: 'auto',
    right: 'auto',
    alignSelf: 'flex-start',
    transform: 'none',
  };

  const makeStyle = (status) =>
    status === 2 ? {color:'blue'}:
    status === 1 ? { color: 'orange' } :
    status === 0 ? { color: 'red' } :
    { color: 'green' };

  const columns = [
    { field: 'id', headerName: 'ID', flex: 1, align: 'center', headerAlign: 'center' },
    {
      field: 'name',
      headerName: 'Đơn hàng',
      flex: 2,
      align: 'center',
      headerAlign: 'center',
      renderCell: (params) => <StyledLink to={`/admin/order/show/${params.row.id}`}>{params.value}</StyledLink>,
    },
    {
      field: 'created_at',
      headerName: 'Ngày',
      flex: 1,
      align: 'center',
      headerAlign: 'center',
      renderCell: (params) => format(new Date(params.value), 'dd/MM/yyyy'),
    },
    {
      field: 'status',
      headerName: 'Trạng thái',
      flex: 1,
      align: 'center',
      headerAlign: 'center',
      renderCell: (params) => (
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Typography style={makeStyle(params.value)} align="center">
            {params.value === 2 ? 'Đang giao' : params.value === 1 ? 'Đã xác nhận' : params.value === 0 ? 'Đang xử lý' : 'Đã giao'}
          </Typography>
        </Box>
      ),
    },
  ];

  const [orders, setOrders] = useState([]);
  const [currentMonthOrders, setCurrentMonthOrders] = useState(0);
  const [users, setUsers] = useState([]);
  const [currentMonthUsers, setCurrentMonthUsers] = useState(0);
  const [posts, setPosts] = useState([]);
  const [totalPosts, setTotalPosts] = useState(0);
  const [currentMonthPosts, setCurrentMonthPosts] = useState(0);
  const [totalOrders, setTotalOrders] = useState(0);
  const [totalUsers, setTotalUsers] = useState(0);
  const [totalSales, setTotalSales] = useState(0);
  const [currentMonthSales, setCurrentMonthSales] = useState(0);
  const [weekSalesData, setWeekSalesData] = useState([0, 0, 0, 0, 0, 0, 0]);
  const [currentPage] = useState(0);
  const [pageSize] = useState(4);
  const [latestTransactions, setLatestTransactions] = useState([]);
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);
  const formatOrderPrice = (price) => parseFloat(price) || 0;

  const fetchOrders = async () => {
    try {
      const result = await orderservice.getAll();
      const ordersData = result.data.data || [];
      
      // Sort orders based on created_at to get the latest ones
      const sortedOrders = ordersData.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

      // Get total orders count
      const totalOrdersCount = sortedOrders.length;
      setTotalOrders(totalOrdersCount);

      // Calculate total sales and current month sales
      const sales = sortedOrders.reduce((acc, order) => {
        if (order.status === 3) {
          return acc + formatOrderPrice(order.totalprice);
        }
        return acc;
      }, 0);
      setTotalSales(sales);

      const currentMonthStart = new Date();
      currentMonthStart.setDate(1);

      const currentMonthEnd = new Date();
      currentMonthEnd.setMonth(currentMonthEnd.getMonth() + 1);
      currentMonthEnd.setDate(0);

      const monthOrders = sortedOrders.filter(order =>
        new Date(order.created_at) >= currentMonthStart &&
        new Date(order.created_at) <= currentMonthEnd
      );

      const monthSales = monthOrders.reduce((acc, order) => {
        if (order.status === 3) {
          return acc + formatOrderPrice(order.totalprice);
        }
        return acc;
      }, 0);

      const weekStart = new Date();
      weekStart.setDate(currentMonthStart.getDate() - currentMonthStart.getDay());

      const weekSalesData = [0, 0, 0, 0, 0, 0, 0];

      sortedOrders.forEach(order => {
        const orderDate = new Date(order.created_at);
        if (order.status === 3) {
          const dayOfWeek = (orderDate.getDay() + 6) % 7;  
          if (orderDate >= weekStart && orderDate <= currentMonthEnd) {
            weekSalesData[dayOfWeek] += formatOrderPrice(order.totalprice);
          }
        }
      });

      // Limit latest transactions to 3 and only completed orders (status = 3)
      const latestTransactions = sortedOrders.filter(order => order.status === 3).slice(0, 3);
      setLatestTransactions(latestTransactions);

      setCurrentMonthSales(monthSales);
      setCurrentMonthOrders(monthOrders.length);
      setOrders(sortedOrders);
      setWeekSalesData(weekSalesData);
    } catch (error) {
      console.error('Error fetching orders:', error);
    }
  };

  const fetchUsers = async () => {
    try {
      const result = await userservice.getAll();
      const usersData = result.data.data || [];
      const totalUsersCount = usersData.length;
      setTotalUsers(totalUsersCount);

      const currentMonth = new Date();
      const monthUsers = usersData.filter(user =>
        isSameMonth(new Date(user.created_at), currentMonth)
      );
      setCurrentMonthUsers(monthUsers.length);
      setUsers(usersData);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const fetchPosts = async () => {
    try {
      const result = await postservice.getAll();
      const postsData = result.data.data || [];
      const totalPostsCount = postsData.length;
      setTotalPosts(totalPostsCount);

      const currentMonth = new Date();
      const monthPosts = postsData.filter(post =>
        isSameMonth(new Date(post.created_at), currentMonth)
      );
      setCurrentMonthPosts(monthPosts.length);
      setPosts(postsData);
    } catch (error) {
      console.error('Error fetching posts:', error);
    }
  };

  useEffect(() => {
    fetchOrders();
    fetchUsers();
    fetchPosts();
  }, []);

  const StyledLink = styled(Link)(({ theme }) => ({
    color: theme.palette.mode === 'dark' ? '#ffffff' : '#000000',
    textDecoration: 'none',
  }));

  const handleClick = (event) => {
    event.preventDefault();
    console.info('You clicked a breadcrumb.');
  };

  const getCurrentPageData = () => {
    const start = currentPage * pageSize;
    const end = start + pageSize;
    return orders.slice(start, end);
  };

  return (
    <Paper
      sx={{
        paddingTop: 10,
        boxShadow: 'none',
        overflowX: 'hidden',
        paddingLeft: 2,
        paddingRight: 2,
        width: '100%',
        paddingBottom:2
      }}
    >
      <Grid container onClick={handleClick} sx={{ marginBottom: 2 }}>
      <Breadcrumbs aria-label="breadcrumb" sx={{ textTransform: 'uppercase' }}>
          {pathnames.map((name, index) => {
            const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
            const isLast = index === pathnames.length - 1;
            return isLast ? (
              <Typography key={name} color="textPrimary">
                {name}
              </Typography>
            ) : (
              <Link key={name} to={routeTo} style={{ textDecoration: 'none' }}>
                {name}
              </Link>
            );
          })}
        </Breadcrumbs>
      </Grid>
      <Grid container rowSpacing={4.5} columnSpacing={2.75}>
        {/* row 1 */}
        <Grid item xs={12} sx={{ mb: -2.25 }}>
          <Typography variant="h5">Dashboard</Typography>
        </Grid>
        <Grid item xs={12} sm={6} md={4} lg={3}>
  <AnalyticEcommerce
    title="Tổng bài viết"
    count={totalPosts.toLocaleString()}
    extra={currentMonthPosts.toLocaleString()}
  />
</Grid>
<Grid item xs={12} sm={6} md={4} lg={3}>
  <AnalyticEcommerce
    title="Tổng số người dùng"
    count={totalUsers.toLocaleString()}
    extra={currentMonthUsers.toLocaleString()}
  />
</Grid>
<Grid item xs={12} sm={6} md={4} lg={3}>
  <AnalyticEcommerce
    title="Tổng số đơn hàng"
    count={totalOrders.toLocaleString()}
    isLoss
    color="warning"
    extra={currentMonthOrders.toLocaleString()}
  />
</Grid>
<Grid item xs={12} sm={6} md={4} lg={3}>
  <AnalyticEcommerce
    title="Tổng số bán ra"
    count={`${totalSales.toLocaleString()} đ`}
    isLoss
    color="warning"
    extra={`${currentMonthSales ? currentMonthSales.toLocaleString() : '0'} đ`}
  />
</Grid>


        <Grid item md={8} sx={{ display: { sm: 'none', md: 'block', lg: 'none' } }} />

        {/* row 2 */}
        <Grid item xs={12} md={7} lg={8}>
          <Grid container alignItems="center" justifyContent="space-between">
            <Grid item>
              <Typography variant="h5">Các đơn hàng gần đây</Typography>
            </Grid>
            <Grid item />
          </Grid>
          <MainCard sx={{ mt: 2 }} content={false}>
            <Grid style={{ height: 495, width: '100%', overflowX: 'auto' }}>
              <DataGrid
                rows={getCurrentPageData()}
                columns={columns}
                rowHeight={100}
                sx={{
                  minWidth: 'auto',
                  '& .MuiDataGrid-columnSeparator': {
                    display: 'none',
                  },
                  '& .MuiDataGrid-cell': {
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  },
                  '& .MuiDataGrid-columnHeaders': {
                    backgroundColor: '#f0f0f0',
                  },
                  '& .MuiInputBase-root': {
                    display: 'flex !important',
                  },
                  '& .MuiSelect-select': {
                    display: 'none !important',
                  },
                  '& .MuiTablePagination-select': {
                    display: 'none !important',
                  },
                  '& .MuiTablePagination-selectLabel': {
                    display: 'none !important',
                  },
                  '& .MuiTablePagination-displayedRows': {
                    display: 'none !important',
                  },
                  '& .MuiTablePagination-actions': {
                    display: 'none !important',
                  },
                  '& .MuiDataGrid-row.Mui-selected': {
                    backgroundColor: 'transparent !important',
                  },
                  '& .MuiDataGrid-selectedRowCount': {
                    display: 'none !important',
                  },
                  '& .MuiTablePagination-toolbar': {
                    display: 'none !important',
                  },
                }}
                getRowClassName={(params) =>
                  `data-grid-row-${params.index % 2 === 0 ? 'even' : 'odd'}`
                }
              />
            </Grid>
          </MainCard>
        </Grid>
        <Grid item xs={12} md={5} lg={4}>
          <Grid container alignItems="center" justifyContent="space-between">
            <Grid item>
              <Typography variant="h5">Thu nhập</Typography>
            </Grid>
            <Grid item />
          </Grid>
          <MainCard sx={{ mt: 2 }} content={false}>
            <Box sx={{ p: 3, pb: 0 }}>
              <Stack spacing={2}>
                <Typography variant="h6" color="text.secondary">Thống kê tuần này</Typography>
                <Typography variant="h4">{weekSalesData.reduce((total, num) => total + num, 0).toLocaleString()} đ</Typography>
              </Stack>
            </Box>
            <WeekBarChart weekSalesData={weekSalesData} />
          </MainCard>
        </Grid>

        {/* row 3 */}
        <Grid item xs={12} md={7} lg={8}>
          {/* Add any additional content or charts here if needed */}
        </Grid>
        
        <Grid item xs={12} md={5} lg={4}>
          <Grid container alignItems="center" justifyContent="space-between">
            <Grid item>
              <Typography variant="h5">Lịch Sử Giao Dịch</Typography>
            </Grid>
            <Grid item />
          </Grid>
          <MainCard sx={{ mt: 2 }} content={false}>
            <List
              component="nav"
              sx={{
                px: 0,
                py: 0,
                height: 300,
                overflowY: 'auto',
                '& .MuiListItemButton-root': {
                  py: 1.5,
                  '& .MuiAvatar-root': avatarSX,
                  '& .MuiListItemSecondaryAction-root': {
                    ...actionSX,
                    position: 'relative',
                  },
                },
              }}
            >
              {latestTransactions.map((order, index) => (
                <ListItemButton divider key={index}>
                  <ListItemAvatar>
                    <Avatar sx={{ color: 'success.main', bgcolor: 'success.lighter' }}>
                      <GiftOutlined />
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText
                    primary={<Typography variant="subtitle1">Đơn hàng {order.name}</Typography>}
                    secondary={format(new Date(order.created_at), 'dd/MM/yyyy, HH:mm')}
                  />
                  <ListItemSecondaryAction>
                    <Stack alignItems="flex-end">
                      <Typography variant="subtitle1" noWrap>
                        + {formatOrderPrice(order.totalprice).toLocaleString()} đ
                      </Typography>
                      <Typography variant="h6" color="secondary" noWrap>
                        100%
                      </Typography>
                    </Stack>
                  </ListItemSecondaryAction>
                </ListItemButton>
              ))}
            </List>
          </MainCard>
        </Grid>
      </Grid>
    </Paper>
  );
};

export default Dashboard;

            


