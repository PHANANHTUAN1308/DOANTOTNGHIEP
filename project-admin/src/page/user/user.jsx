import React, { useState, useEffect } from "react";
import { DataGrid } from '@mui/x-data-grid';
import { Button, Paper, Grid, Breadcrumbs, Typography, Stack, Box, Select, MenuItem } from "@mui/material";
import { Link, useLocation } from "react-router-dom";
import EditIcon from '@mui/icons-material/Edit';
import { GridToolbar } from "@mui/x-data-grid";
import MainCard from "../../components/MainCard";
import { styled } from "@mui/styles";
import * as XLSX from 'xlsx'; // Import the XLSX library
import CustomizedHook from "./Search";
import userservice from "../../service/UserSevice";

const StyledLink = styled(Link)(({ theme }) => ({
  color: theme.palette.mode === 'dark' ? '#ffffff' : '#000000',
  textDecoration: "none"
}));

function MainU() {
  const [user, setUser] = useState([]);
  const [statusDelete, setStatusDelete] = useState(false); // assuming statusDelete is boolean
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);
  const [filtered, setFiltered] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(0);
  const [pageSize, setPageSize] = useState(4);

  useEffect(() => {
    fetchUsers();
  }, [statusDelete]); // Update user list when statusDelete changes

  const fetchUsers = async () => {
    try {
      const result = await userservice.getAll();
      const users = result.data.data || [];
      setPageSize(users.length); // Safeguard for undefined
      setUser(users);
      setFiltered(users);
    } catch (error) {
      console.error('Error fetching topics:', error);
    }
  };
  useEffect(() => {
    const filtereds = user.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));
    setFiltered(filtered);
  }, [searchTerm, user]);

  const handleStatusChange = async (event, id) => {
    const newValue = parseInt(event.target.value);
    const ToUpdate = user.find(p => p.id === id);

    if (!ToUpdate) {
      console.error('Topic not found:', id);
      return;
    }

    try {
      await userservice.update({ ...ToUpdate, status: newValue }, id);
      setUser(prev =>
        prev.map(p =>
          p.id === id ? { ...p, status: newValue } : p
        )
      );
      setFiltered(prev =>
        prev.map(p =>
          p.id === id ? { ...p, status: newValue } : p
        )
      );
    } catch (error) {
      console.error('Error updating topic status:', error);
    }
  };

  const makeStyle = (status) => {
    return status === 1 ? { color: "green" } :status === 2 ? { color: "blue" } : { color: "red" };
  };
  const handlePageChange = (params) => {
    setCurrentPage(params.page);
  };

  const handlePageSizeChange = (params) => {
    setPageSize(params.pageSize);
    setCurrentPage(0); // Reset to the first page whenever the page size changes
  };

  const columns = [
    { field: 'id', headerName: 'ID', flex: 1, align: 'center', headerAlign: 'center' },
    { field: 'name', headerName: 'Tên Khách hàng', flex: 2, align: 'center', headerAlign: 'center' },
    { field: 'username', headerName: 'Tài khoản', flex: 2, align: 'center', headerAlign: 'center' },
    { field: 'email', headerName: 'Email', flex: 2, align: 'center', headerAlign: 'center' },
    { field: 'address', headerName: 'Địa chỉ', flex: 2, align: 'center', headerAlign: 'center' },
    { field: 'phone', headerName: 'Số điện thoại', flex: 2, align: 'center', headerAlign: 'center' },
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
            <MenuItem value={1} style={makeStyle(1)} disabled={params.value === 1}>Quản trị</MenuItem>
            <MenuItem value={2} style={makeStyle(2)} disabled={params.value === 2}>Khách hàng</MenuItem>
            <MenuItem value={0} style={makeStyle(0)} disabled={params.value === 0}>Khoá</MenuItem>
          </Select>
        </Box>
      )
    },
    { 
      field: 'actions', 
      headerName: 'Hành động',
      flex: 1,
      align: 'center',
      headerAlign: 'center',
      renderCell: (params) => (
        <Stack direction="row" spacing={1} justifyContent="center">
          <Button component={Link} to={`/admin/user/update/${params.row.id}`}>
            <EditIcon style={{ cursor: "pointer" }} />
          </Button>
        </Stack>
      )
    }
  ];

  const getCurrentPageData = () => {
    const start = currentPage * pageSize;
    const end = start + pageSize;
    return filtered.slice(start, end);
  };

  const exportToExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(filtered);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Users');
    XLSX.writeFile(workbook, 'Users.xlsx');
  };

  return (
    <Paper sx={{ paddingTop: 10, boxShadow: 'none', overflowX: 'hidden', paddingLeft: 2, paddingRight: 2, width: '100%' }}>
      <Grid container sx={{ marginBottom: 2 }}>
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
          <CustomizedHook setSearchTerm={setSearchTerm} setFiltered={setFiltered} data={user} />
        </Grid>
        <Grid item sm={12} display="flex" justifyContent="flex-end">
          <Button
            onClick={exportToExcel}
            variant="contained"
            color="primary"
            size="small"
          >
            Xuất Excel
          </Button>
        </Grid>
      </Grid>
      <MainCard sx={{ mt: 2 }} content={false}>
        <Grid container style={{ height: 400, width: '100%' }}>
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
              toolbarExportCSV: "Tệp CSV",
              toolbarColumnsLabel: "Tìm kiếm",
              toolbarExportPrint: "In",
              columnsManagementShowHideAllText: "Hiện/Ẩn tất cả",
              columnsManagementReset: "Làm mới",
              columnsManagementNoColumns: "Không có cột nào",
              columnsManagementSearchTitle: "Tìm kiếm",
              filterPanelColumns: "Cột",
              filterPanelInputPlaceholder: "Nhập dữ liệu",
              filterPanelOperator: "Phương thức",
              filterPanelInputLabel: "Giá trị",
              filterOperatorContains: "Chứa",
              filterOperatorEquals: "Bằng với",
              filterOperatorStartsWith: "Bắt đầu với",
              filterOperatorEndsWith: "Kết thúc với",
              filterOperatorIsNotEmpty: "Không rỗng",
              filterOperatorIsEmpty: "Rỗng",
              filterOperatorIsAnyOf: "Với bất kỳ",
              toolbarDensityCompact: "Nhỏ gọn",
              toolbarDensityStandard: "Vừa đủ",
              toolbarDensityComfortable: "To",
            }}
            slots={{ toolbar: GridToolbar }}
            onPageChange={handlePageChange}
            onPageSizeChange={handlePageSizeChange}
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

export default MainU;
