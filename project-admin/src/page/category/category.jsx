import React, { useEffect, useState } from "react";
import { DataGrid } from '@mui/x-data-grid';
import { Button, Paper, Grid, Breadcrumbs, Typography, Stack, Box, Select, MenuItem } from "@mui/material";
import { Link, useLocation } from "react-router-dom";
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import FreeSolo from "./Search";
import categoryservice from "../../service/CategoryService";
import { format } from 'date-fns';
import { styled } from '@mui/material/styles';
import { GridToolbar } from "@mui/x-data-grid";
import MainCard from "../../components/MainCard";
import { blue, green } from "@mui/material/colors";
import * as XLSX from 'xlsx';
import CustomizedHook from "./Search";

const StyledLink = styled(Link)(({ theme }) => ({
  color: theme.palette.mode === 'dark' ? '#ffffff' : '#000000',
  textDecoration: "none"
}));
function MainCate() {
  const [category, setCategory] = useState([]);
  const [statusDelete, setStatusDelete] = useState([]);
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);
  const [filtered, setFiltered] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(0);
  const [pageSize, setPageSize] = useState(4);

  const fetchCategories = async () => {
    try {
      const result = await categoryservice.getAll();
      const categories = result.data.data || [];
      setCategory(categories);
      setPageSize(categories.length);
      setFiltered(categories);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, [statusDelete]);

  useEffect(() => {
    const filtereds = category.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));
    setFiltered(filtered);
  }, [searchTerm, category]);

  useEffect(() => {
    setFiltered(category);
  }, [category]);

  const handleStatusChange = async (event, id) => {
    const newValue = parseInt(event.target.value);
    const ToUpdate = category.find(p => p.id === id);
  
    if (!ToUpdate) {
      console.error('Product not found:', id);
      return;
    }
  
    try {
      await categoryservice.update({
        ...ToUpdate,
        status: newValue
      }, id);
      setCategory(prev =>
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

  const handlePageChange = (params) => {
    setCurrentPage(params.page);
  };

  const handlePageSizeChange = (params) => {
    setPageSize(params.pageSize);
    setCurrentPage(0);
  };

  const categoryDelete = (id) => {
    categoryservice.remove(id)
      .then(res => {
        setStatusDelete(res.data.data.id);
        alert(res.data.message);
        fetchCategories();
      })
      .catch(error => {
        if (error.response && error.response.data) {
          alert(error.response.data.message || "Đã xảy ra lỗi");
        } else {
          alert("Đã xảy ra lỗi không xác định");
        }
      });
  };

  const StyledLink = styled(Link)(({ theme }) => ({
    color: theme.palette.mode === 'dark' ? '#ffffff' : '#000000',
    textDecoration: "none"
  }));

  const makeStyle = (status) => (status === 1)
    ? { color: 'green' }
    : status === 0
    ? { color: 'red' }
    : { color: 'white' };

  const columns = [
    { field: 'id', headerName: 'ID', flex: 1, align: 'center', headerAlign: 'center' },
    {
      field: 'name',
      headerName: 'Tên Danh Mục',
      flex: 2,
      align: 'center',
      headerAlign: 'center',
      renderCell: (params) => <StyledLink to={`/admin/category/show/${params.row.id}`}>{params.value}</StyledLink>
    },
    {
      field: 'parent_id',
      headerName: 'Danh mục cha',
      flex: 1,
      align: 'center',
      headerAlign: 'center'
    },
    {
      field: 'description',
      headerName: 'Mô tả',
      flex: 1,
      align: 'center',
      headerAlign: 'center'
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
      headerName: 'Trạng Thái',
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
      headerName: 'Hành Động',
      flex: 1,
      align: 'center',
      headerAlign: 'center',
      renderCell: (params) => (
        <Stack direction="row" spacing={1} justifyContent="center">
          <Button component={Link} to={`/admin/category/update/${params.row.id}`}>
            <EditIcon style={{ cursor: "pointer" }} />
          </Button>
          <Button onClick={() => categoryDelete(params.row.id)}>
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
      XLSX.utils.book_append_sheet(workbook, worksheet, 'Categories');
      XLSX.writeFile(workbook, 'Categories.xlsx');
    };

  return (
    <Paper sx={{ paddingTop: 10, boxShadow: 'none', overflowX: 'hidden', paddingLeft: 2, paddingRight: 2, width: '100%' }}>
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
          <CustomizedHook setSearchTerm={setSearchTerm} setFiltered={setFiltered} data={category} />
        </Grid>
        <Grid item sm={12} display="flex" justifyContent="flex-end">
          <Button component={Link} to="/admin/category/create" size="small" variant="contained" startIcon={<AddIcon />} sx={{ borderRadius: 2, backgroundColor: green[500], '&:hover': { backgroundColor: green[700] } }}>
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

export default MainCate;

