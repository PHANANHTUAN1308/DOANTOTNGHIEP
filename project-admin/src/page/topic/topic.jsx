import React, { useEffect, useState } from "react";
import { DataGrid } from '@mui/x-data-grid';
import { Button, Paper, Grid, Breadcrumbs, Typography, Stack, Box, Select, MenuItem } from "@mui/material";
import { Link, useLocation } from "react-router-dom";
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { format } from 'date-fns';
import topicservice from "../../service/TopicService";
import { styled } from '@mui/material/styles';
import { GridToolbar } from "@mui/x-data-grid";
import * as XLSX from 'xlsx';
import CustomizedHook from "./Search";
import MainCard from "../../components/MainCard";
import { green } from "@mui/material/colors";

const StyledLink = styled(Link)(({ theme }) => ({
  color: theme.palette.mode === 'dark' ? '#ffffff' : '#000000',
  textDecoration: "none"
}));

function MainTop() {
  const [topic, setTopic] = useState([]);
  const [statusDelete, setStatusDelete] = useState(false);
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);
  const [filtered, setFiltered] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(0);
  const [pageSize, setPageSize] = useState(4);

  const fetchTopics = async () => {
    try {
      const result = await topicservice.getAll();
      const topics = result.data.data || []; // Safeguard for undefined
      setPageSize(topics.length);
      setTopic(topics);
      setFiltered(topics);
    } catch (error) {
      console.error('Error fetching topics:', error);
    }
  };

  useEffect(() => {
    fetchTopics();
  }, [statusDelete]);

  const topicDelete = async (id) => {
    try {
      const res = await topicservice.remove(id);
      setStatusDelete(!statusDelete); // Toggle statusDelete to trigger re-fetch
      alert(res.data.message);
    } catch (error) {
      console.error('Error deleting topic:', error);
    }
  };

  useEffect(() => {
    const filtereds = topic.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));
    setFiltered(filtered);
  }, [searchTerm, topic]);

  const handleStatusChange = async (event, id) => {
    const newValue = parseInt(event.target.value);
    const ToUpdate = topic.find(p => p.id === id);

    if (!ToUpdate) {
      console.error('Topic not found:', id);
      return;
    }

    try {
      await topicservice.update({ ...ToUpdate, status: newValue }, id);
      setTopic(prev =>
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
    return status === 1 ? { color: "green" } : { color: "red" };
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
    {
      field: 'name',
      headerName: 'Tên Chủ Đề',
      flex: 2,
      align: 'center',
      headerAlign: 'center',
      renderCell: (params) => <StyledLink to={`/admin/topic/show/${params.row.id}`}>{params.value}</StyledLink>
    },
    {
      field: 'parent_id',
      headerName: 'Danh mục cha',
      flex: 1,
      align: 'center',
      headerAlign: 'center'
    },
    {
      field: 'slug',
      headerName: 'Slug',
      flex: 1,
      align: 'center',
      headerAlign: 'center'
    },
    {
      field: 'created_at',
      headerName: 'Ngày tạo',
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
      headerName: 'Hành động',
      flex: 1,
      align: 'center',
      headerAlign: 'center',
      renderCell: (params) => (
        <Stack direction="row" spacing={1} justifyContent="center">
          <Button component={Link} to={`/admin/topic/update/${params.row.id}`}>
            <EditIcon style={{ cursor: "pointer" }} />
          </Button>
          <Button onClick={() => topicDelete(params.row.id)}>
            <DeleteIcon color="error" style={{ cursor: "pointer" }} />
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
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Topics');
    XLSX.writeFile(workbook, 'Topics.xlsx');
  };

  const handleClick = (event) => {
    event.preventDefault();
    console.info('You clicked a breadcrumb.');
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
          <CustomizedHook setSearchTerm={setSearchTerm} setFiltered={setFiltered} data={topic} />
        </Grid>
        <Grid item sm={12} display="flex" justifyContent="flex-end">
          <Button component={Link} to="/admin/topic/create" size="small" variant="contained" startIcon={<AddIcon />} sx={{ borderRadius: 2, backgroundColor: green[500], '&:hover': { backgroundColor: green[700] } }}>
            Thêm
          </Button>
        </Grid>
      </Grid>
      <MainCard sx={{ mt: 2 }} content={false}>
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
              toolbarExportCSV: "Tệp CSV",
              toolbarColumnsLabel: "Tìm kiếm",
              toolbarExportPrint: "In",
              columnsManagementShowHideAllText: "Hiện/Ẩn tất cả",
              columnsManagementReset: "Làm mới",
              columnsPanelHideAllButton: "Ẩn tất cả",
              columnsPanelShowAllButton: "Hiện tất cả",
              columnsPanelTextFieldLabel: "Tìm kiếm",
              columnsPanelTextFieldPlaceholder: "Tên cột",
              toolbarFiltersTooltipHide: "Ẩn bộ lọc",
              toolbarFiltersTooltipShow: "Hiện bộ lọc",
              toolbarDensityCompact: "Hẹp",
              toolbarDensityStandard: "Tiêu chuẩn",
              toolbarDensityComfortable: "Thoải mái",
              columnMenuUnsort: "Không sắp xếp",
              columnMenuSortAsc: "Sắp xếp tăng dần",
              columnMenuSortDesc: "Sắp xếp giảm dần",
              columnMenuFilter: "Lọc",
              columnMenuHideColumn: "Ẩn",
              columnMenuShowColumns: "Hiện cột",
              columnMenuManageColumns: "Quản lý cột",
            }}
            onPageChange={handlePageChange}
            onPageSizeChange={handlePageSizeChange}
            components={{ Toolbar: GridToolbar }}
            componentsProps={{
              toolbar: { showQuickFilter: true, quickFilterProps: { debounceMs: 500 }, csvOptions: { utf8WithBom: true, fileName: 'Topics' }, printOptions: { fileName: 'Topics' } },
            }}
          />
        </Grid>
      </MainCard>
    </Paper>
  );
}

export default MainTop;
