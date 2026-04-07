import React, { useEffect, useState } from "react";
import { DataGrid, GridToolbar } from '@mui/x-data-grid';
import { Button, Paper, Grid, Breadcrumbs, Typography, Box, IconButton, Tooltip } from '@mui/material';
import { Link, useLocation } from 'react-router-dom';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { format } from 'date-fns';
import { styled } from '@mui/material/styles';
import FreeSolo from "./Search";
import storageservice from "../../service/StorageService";
import {green} from '@mui/material/colors';
import MainCard from "../../components/MainCard";

const StyledLink = styled(Link)(({ theme }) => ({
  color: theme.palette.mode === 'dark' ? '#ffffff' : '#000000',
  textDecoration: "none"
}));


function MainStorage() {
  const [storage, setStorage] = useState([]);
  const [statusDelete, setStatusDelete] = useState([]);
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);

  const [currentPage, setCurrentPage] = useState(0);
  const [pageSize, setPageSize] = useState(4);

  const fetchStorages = async () => {
    try {
      const result = await storageservice.getAll();
      const storages = result.data.data || []; // Safeguard for undefined
      const totals = storages.length;
      setPageSize(totals);
      setStorage(storages);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  useEffect(() => {
    fetchStorages();
  }, [statusDelete]);

  const handlePageChange = (params) => {
    setCurrentPage(params.page);
  };

  const handlePageSizeChange = (params) => {
    setPageSize(params.pageSize);
    setCurrentPage(0); // Reset to the first page whenever the page size changes
  };
  const storageDelete = (id) => {
    storageservice.remove(id)
      .then(res => {
        setStatusDelete(res.data.data.id);
        alert(res.data.message);
        fetchStorages();
      })
      .catch(error => {
        console.error('Error deleting storage:', error);
      });
  };

  const columns = [
    { field: 'id', headerName: 'ID', flex: 1, align: 'center', headerAlign: 'center',  },
    {
      field: 'name',
      headerName: 'Tên Sản phẩm',
      flex: 2,
      align: 'center',
      headerAlign: 'center',
    },
    {
      field: 'qty',
      headerName: 'Số lượng',
      flex: 1,
      align: 'center',
      headerAlign: 'center',
    },
    {
      field: 'created_at',
      headerName: 'Ngày nhập',
      flex: 1,
      align: 'center',
      headerAlign: 'center',
      renderCell: (params) => format(new Date(params.value), 'dd/MM/yyyy')
    },
    
    {
      field: 'actions',
      headerName: 'Actions',
      flex: 1,
      align: 'center',
      headerAlign: 'center',
      renderCell: (params) => (
        <Box display="flex" justifyContent="center">
          <Tooltip title="Edit">
            <IconButton component={Link} to={`/admin/storage/update/${params.row.id}`} color="primary">
              <EditIcon />
            </IconButton>
          </Tooltip>
          <Tooltip title="Delete">
            <IconButton onClick={() => storageDelete(params.row.id)} color="error">
              <DeleteIcon />
            </IconButton>
          </Tooltip>
        </Box>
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
    return storage.slice(start, end);
  };

  return (
    <Paper sx={{ padding: 3, boxShadow: 'none', overflowX: 'hidden', width: '100%', height: 'calc(100vh - 64px)', paddingTop: 10, overflowY: 'auto' }}>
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
        <Grid item xs={12} sm={6}>
          <MainCard content={false}> 
          <FreeSolo />
          </MainCard>
          
        </Grid>
        <Grid item xs={12} sm={6} display="flex" justifyContent="flex-end">
          <Button component={Link} to="/admin/storage/create" variant="contained" startIcon={<AddIcon />} sx={{ borderRadius: 2, backgroundColor: green[500], '&:hover': { backgroundColor: green[700] } }}>
            Thêm
            </Button>
        </Grid>
      </Grid>
      <MainCard sx={{mt:2}} content={false}> 
      <Grid container style={{ height: 500, width: '100%', overflowX: 'auto' }}>
        <DataGrid
          rows={getCurrentPageData()}
          columns={columns}
          pagination
          rowHeight={100}
          pageSize={pageSize}
          page={currentPage}
          checkboxSelection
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

export default MainStorage;

