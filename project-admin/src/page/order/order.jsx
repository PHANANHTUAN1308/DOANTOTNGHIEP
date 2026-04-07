
import { useEffect, useState } from "react";
import { DataGrid } from '@mui/x-data-grid';
import { Button, Paper, Grid, Breadcrumbs, Typography, Stack, Box, Select, MenuItem } from "@mui/material";
import { Link, useLocation } from "react-router-dom";
import DeleteIcon from '@mui/icons-material/Delete';
import VisibilityIcon from '@mui/icons-material/Visibility';
import orderservice from "../../service/OrderService";
import * as XLSX from 'xlsx';
import { format } from 'date-fns';
import { styled, useTheme } from '@mui/material/styles';
import { GridToolbar } from "@mui/x-data-grid";
import MainCard from "../../components/MainCard";
import CustomizedHook from "./Search";
import { blue } from "@mui/material/colors";

function MainOr() {
  const [orders, setOrders] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [statusDelete, setStatusDelete] = useState([]);
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);
  const [currentPage, setCurrentPage] = useState(0);
  const [pageSize, setPageSize] = useState(4);
  const [searchTerm, setSearchTerm] = useState("");
  const fetchOrders = async () => {
    try {
      const result = await orderservice.getAll();
      const order = result.data.data || []; // Safeguard for undefined
      const totals = order.length;
      setPageSize(totals);
      setOrders(order);
      setFiltered(order);
    } catch (error) {
      console.error('Error fetching orders:', error);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [statusDelete]);

  const handlePageChange = (params) => {
    setCurrentPage(params.page);
  };

  const handlePageSizeChange = (params) => {
    setPageSize(params.pageSize);
    setCurrentPage(0);
  };

  const orderDelete = (id) => {
    orderservice.remove(id)
      .then(res => {
        setStatusDelete(res.data.data.id);
        alert(res.data.message);
        fetchOrders();
      })
      .catch(error => {
        console.error('Error deleting order:', error);
      });
  };
  const handleStatusChange = async (event, id) => {
    const newValue = parseInt(event.target.value);
    const ToUpdate = orders.find(p => p.id === id);
  
    if (!ToUpdate) {
      console.error('Product not found:', id);
      return;
    }
  
    try {
      await orderservice.update({
        ...ToUpdate,
        status: newValue
      }, id);
      setOrders(prev =>
        prev.map(p =>
          p.id === id ? { ...p, status: newValue } : p
        )
      );
      setFiltered(prev =>
        prev.map(p =>
          p.id === id ? { ...p, status: newValue } : p
        )
      );
      window.location.reload();
    } catch (error) {
      console.error('Error updating product status:', error);
    }

  };

  useEffect(() => {
    const filtereds = orders.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));
    setFiltered(filtered);
  }, [searchTerm, orders]);

  useEffect(() => {
    setFiltered(orders);
  }, [orders]);

  const StyledLink = styled(Link)(({ theme }) => ({
    color: theme.palette.mode === 'dark' ? '#ffffff' : '#000000',
    textDecoration: "none"
  }));

  const makeStyle = (status) =>
    status === 2 ? {color:'blue'}:
    status === 1 ? { color: 'orange' } :
    status === 0 ? { color: 'red' } :
    { color: 'green' };

  const columns = [
    { field: 'id', headerName: 'ID', flex: 1, align: 'center', headerAlign: 'center'},
    { 
      field: 'name', 
      headerName: 'Đơn hàng', 
      flex: 2,
      align: 'center', 
      headerAlign: 'center',
      renderCell: (params) => <StyledLink to={`/admin/order/show/${params.row.id}`}>{params.value}</StyledLink> 
    },
    { 
      field: 'user_id', 
      headerName: 'Mã khách hàng', 
      flex: 1,
      align: 'center',
      headerAlign: 'center',
    },
    { 
      field: 'phone', 
      headerName: 'Số điện thoại', 
      flex: 1,
      align: 'center',
      headerAlign: 'center',
    },
    { 
      field: 'email', 
      headerName: 'Email', 
      flex: 1,
      align: 'center',
      headerAlign: 'center',
    },
    { 
      field: 'created_at', 
      headerName: 'Ngày', 
      flex: 1,
      align: 'center',
      headerAlign: 'center',
      renderCell: (params) => format(new Date(params.value), 'dd/MM/yyyy') 
    },
    { 
      field: 'status', 
      headerName: 'Trạng thái', 
      flex: 1,
      align: 'center',
      headerAlign: 'center',
      renderCell: (params) => (
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Select
          value={params.value}
          onChange={(event) => handleStatusChange(event, params.row.id)}
        >
          <MenuItem value={0} style={makeStyle(0)} disabled={params.value === 0}>Chưa xác nhận</MenuItem>
          <MenuItem value={1} style={makeStyle(1)} disabled={params.value === 1}>Đã xác nhận</MenuItem>
          <MenuItem value={2} style={makeStyle(2)} disabled={params.value === 2}>Đang vận chuyển</MenuItem>
          <MenuItem value={3} style={makeStyle(3)} disabled={params.value === 3}>Đã giao</MenuItem>
        </Select>
      </Box>
      ),
    },
    { 
      field: 'actions', 
      headerName: 'Chức năng',
      flex: 1,
      align: 'center',
      headerAlign: 'center',
      renderCell: (params) => (
        <Stack direction="row" spacing={1} justifyContent="center">
          <Button component={Link} to={`/admin/order/show/${params.row.id}`}>
            <VisibilityIcon style={{ cursor: "pointer" }} />
          </Button>
          <Button onClick={() => orderDelete(params.row.id)}>
            <DeleteIcon color="error" style={{ cursor: "pointer" }} />
          </Button>
        </Stack>
       )
}
];

const handleClick = (event) => {
event.preventDefault();
console.info('You clicked a breadcrumb.');
};
const getCurrentPageData = () => {
  const start = currentPage * pageSize;
  const end = start + pageSize;
  return filtered.slice(start, end);
};


const exportToExcel = () => {
  const worksheet = XLSX.utils.json_to_sheet(filtered);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Orders');
  XLSX.writeFile(workbook, 'Orders.xlsx');
};
return (
<Paper sx={{paddingTop: 10, boxShadow: 'none', overflowX: 'hidden', paddingLeft: 2, paddingRight: 2, width: '100%'}}>
<Grid container onClick={handleClick} sx={{ marginBottom: 2, }}>
        <Breadcrumbs aria-label="breadcrumb" sx={{ textTransform: 'uppercase' }}>
          {pathnames.map((name, index) => {
            const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
            const isLast = index === pathnames.length - 1;
            return isLast ? (
              <Typography key={name} color="textPrimary">{name}</Typography>
            ) : (
              <StyledLink key={name} to={routeTo}>
                {name}
              </StyledLink>
            );
          })}
        </Breadcrumbs>
      </Grid>
  <Grid container spacing={2} sx={{ marginBottom: 2 }}>
  <Grid item sm={12}>
          <CustomizedHook setSearchTerm={setSearchTerm} setFiltered={setFiltered} data={orders} />
        </Grid>
        <Grid item sm={12} display="flex" justifyContent="flex-end">
    <Button onClick={exportToExcel} size="small" variant="contained" sx={{ borderRadius: 2, backgroundColor: blue[500], '&:hover': { backgroundColor: blue[700] }, ml: 2 }}>
            Xuất Excel
          </Button>
    </Grid>
  </Grid>
  <MainCard sx={{mt:2}} content={false}>
  <Grid style={{ height: 400, width: '100%',overflowX: 'auto'  }}>
    <DataGrid
      rows={getCurrentPageData()}
      columns={columns}
      pagination
      rowHeight={100}
      pageSize={pageSize}
      page={currentPage}
      
      paginationMode="client"
      localeText={{
        toolbarFilters: "Bộ lọc",
        toolbarDensity: "Độ rộng",
        toolbarColumns: "Các cột",
        toolbarExport: "Xuất File",
        toolbarExportCSV:"Tệp CSV",
        toolbarColumnsLabel:"Tìm kiếm",
        toolbarExportPrint:"In",
        columnsManagementShowHideAllText:"Hiện/Ẩn tất cả",
        columnsManagementReset:"Làm mới",
        columnsManagementNoColumns:"Không có cột nào",
        columnsManagementSearchTitle:"Tìm kiếm",
        filterPanelColumns:"Cột",
        filterPanelInputPlaceholder:"Nhập dữ liệu",
        filterPanelOperator:"Phương thức",
        filterPanelInputLabel:"Giá trị",
        filterOperatorContains:"Chứa",
        filterOperatorEquals:"Bằng với",
        filterOperatorStartsWith:"Bắt đầu với",
        filterOperatorEndsWith:"Kết thúc với",
        filterOperatorIsNotEmpty:"Không rỗng",
        filterOperatorIsEmpty:"Rỗng",
        filterOperatorIsAnyOf:"Với bất kỳ",
        toolbarDensityCompact:"Nhỏ gọn",
        toolbarDensityStandard:"Vừa đủ",
        toolbarDensityComfortable:"To",
      }}
      components={{ Toolbar: GridToolbar }}
      onPageChange={(params) => handlePageChange(params)}
      onPageSizeChange={(params) => handlePageSizeChange(params)}
      pageSizeOptions={[4, 8, 12, 16, 100]}
      sx={{
        minWidth: "auto",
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
        '& .MuiDataGrid-virtualScrollerContent': {
        },
        // Ensuring the toolbar elements are visible on all screen sizes
        '& .MuiInputBase-root': {
          display: 'flex !important',
        },
        '& .MuiInputBase-colorPrimary': {
          display: 'flex !important',
        },
        '& .MuiTablePagination-input': {
          display: 'flex !important',
        },
        
      }}
      
      getRowClassName={(params) => `data-grid-row-${params.index % 2 === 0 ? 'even' : 'odd'}`}
    />
  </Grid>
  </MainCard>
</Paper>
);
}

export default MainOr;
