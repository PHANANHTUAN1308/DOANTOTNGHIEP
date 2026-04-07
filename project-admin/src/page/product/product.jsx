import React, { useEffect, useState } from "react";
import { DataGrid, GridToolbar } from '@mui/x-data-grid';
import { Button, Paper, Grid, Breadcrumbs, Typography, Box, IconButton, Tooltip, MenuItem, Select } from '@mui/material';
import { Link, useLocation } from 'react-router-dom';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { format } from 'date-fns';
import { styled } from '@mui/material/styles';
import CustomizedHook from "./Search";
import productservice from "../../service/ProductService";
import { urlImage } from "../../config";
import { blue, green, red } from '@mui/material/colors';
import MainCard from "../../components/MainCard";
import * as XLSX from 'xlsx';

const StyledLink = styled(Link)(({ theme }) => ({
  color: theme.palette.mode === 'dark' ? '#ffffff' : '#000000',
  textDecoration: "none"
}));

function MainPro() {
  const [product, setProduct] = useState([]);
  const [statusDelete, setStatusDelete] = useState([]);
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);
  const [filtered, setFiltered] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const [currentPage, setCurrentPage] = useState(0);
  const [pageSize, setPageSize] = useState(4);

  const fetchProducts = async () => {
    try {
      const result = await productservice.getAll();
      const products = result.data.data || []; // Safeguard for undefined
      const totals = products.length;
      setPageSize(totals);
      setProduct(products);
      setFiltered(products);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };
  useEffect(() => {
    fetchProducts();
  }, [statusDelete]);
  
  useEffect(() => {
    const filtereds = product.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));
    setFiltered(filtered);
  }, [searchTerm, product]);
  
  useEffect(() => {
    setFiltered(product);
  }, [product]);

  
  const handleStatusChange = async (event, id) => {
    const newValue = parseInt(event.target.value);
    const ToUpdate = product.find(p => p.id === id);
  
    if (!ToUpdate) {
      console.error('Product not found:', id);
      return;
    }
  
    try {
      await productservice.update({
        ...ToUpdate,
        status: newValue
      }, id);
      setProduct(prev =>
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
  
  const makeStyle = (status) => {
    return status === 1 ? { color: "green" } : { color: "red" };
  };

  const handlePageChange = (params) => {
    setCurrentPage(params.page);
  };

  const handlePageSizeChange = (params) => {
    setPageSize(params.pageSize);
    setCurrentPage(0); // Reset to the first page whenever the page size changes
  };
  const productDelete = (id) => {
    productservice.remove(id)
      .then(res => {
        setStatusDelete(res.data.id);
        alert(res.data.message);
      })
      .catch(error => {
        console.error('Error deleting product:', error);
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
      renderCell: (params) => <StyledLink to={`/admin/product/show/${params.row.id}`}>{params.value}</StyledLink>
    },
    {
      field: 'image',
      headerName: 'Hình Ảnh',
      flex: 1,
      align: 'center',
      headerAlign: 'center',
      renderCell: (params) => (
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <img src={`${urlImage}product/${params.value}`}
            alt={params.row.name}
            height={50}
            width={50}
            style={{ borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.2)' }}
          />
        </Box>
      )
    },
    {
      field: 'price',
      headerName: 'Giá',
      flex: 2,
      align: 'center',
      headerAlign: 'center',
      
    },
    {
      field: 'qty',
      headerName: 'Số lượng',
      flex: 2,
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
            <MenuItem value={1} style={makeStyle(1)} disabled={params.value === 1}>Xuất bản</MenuItem>
            <MenuItem value={0} style={makeStyle(0)} disabled={params.value === 0}>Không xuất bản</MenuItem>
          </Select>
        </Box>
      )
    },
    {
      field: 'actions',
      headerName: 'Chức năng',
      flex: 1,
      align: 'center',
      headerAlign: 'center',
      renderCell: (params) => (
        <Box display="flex" justifyContent="center">
          <Tooltip title="Edit">
            <IconButton component={Link} to={`/admin/product/update/${params.row.id}`} color="primary">
              <EditIcon />
            </IconButton>
          </Tooltip>
          <Tooltip title="Delete">
            <IconButton onClick={() => productDelete(params.row.id)} color="error">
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
  return filtered.slice(start, end);
};

  const exportToExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(filtered);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Products');
    XLSX.writeFile(workbook, 'Products.xlsx');
  };

  return (
    <Paper sx={{ padding: 3, boxShadow: 'none', overflowX: 'hidden', width: '100%', paddingTop: 10, overflowY: 'auto' }}>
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
          <CustomizedHook setSearchTerm={setSearchTerm} setFiltered={setFiltered} data={product} />
        </Grid>
        <Grid item sm={12} display="flex" justifyContent="flex-end">
          <Button component={Link} size="small" to="/admin/product/create" variant="contained" startIcon={<AddIcon />} sx={{ borderRadius: 2, backgroundColor: green[500], '&:hover': { backgroundColor: green[700] } }}>
            Thêm
          </Button>
          <Button onClick={exportToExcel} size="small" variant="contained" sx={{ borderRadius: 2, backgroundColor: blue[500], '&:hover': { backgroundColor: blue[700] }, ml: 2 }}>
            Xuất Excel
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
          slots={{ toolbar: GridToolbar }}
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

export default MainPro;
