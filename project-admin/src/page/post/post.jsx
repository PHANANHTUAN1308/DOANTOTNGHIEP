import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Breadcrumbs, Button, Paper, Grid, Typography, Stack, Box } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import postservice from "../../service/PostService";
import { urlImage } from "../../config";
import FreeSolo from "./Search";
import { styled } from "@mui/material/styles";
import { GridToolbar } from "@mui/x-data-grid";
import { format } from "date-fns";
import MainCard from "../../components/MainCard";
import { green } from "@mui/material/colors";

function MainPost() {
    const [posts, setPosts] = useState([]);
    const [statusDelete, setStatusDelete] = useState([]);
    const location = useLocation();
    const pathnames = location.pathname.split('/').filter((x) => x);

    const [currentPage, setCurrentPage] = useState(0); // DataGrid uses 0-based indexing
    const [pageSize, setPageSize] = useState(4);

    const fetchPosts = async () => {
        try {
            const result = await postservice.getAll();
            const postList = result.data.data || []; // Safeguard for undefined
            const totals = postList.length;
            setPageSize(totals);
            setPosts(postList);
        } catch (error) {
            console.error("Error fetching posts:", error);
        }
    };

    useEffect(() => {
        fetchPosts();
    }, [statusDelete]);

    const handlePageChange = (params) => {
        setCurrentPage(params.page);
    };

    const handlePageSizeChange = (params) => {
        setPageSize(params.pageSize);
        setCurrentPage(0); // Reset to the first page whenever the page size changes
    };

    const postDelete = (id) => {
        postservice.remove(id)
            .then(res => {
                setStatusDelete(res.data.data.id);
                alert(res.data.message);
                fetchPosts();
            })
            .catch(error => {
                console.error("Error deleting post:", error);
            });
    };

    const StyledLink = styled(Link)(({ theme }) => ({
        color: theme.palette.mode === "dark" ? "#ffffff" : "#000000",
        textDecoration: "none",
    }));

    const makeStyle = (status) => (status === 1 ? { color: "green" } : { color: "red" });

    const columns = [
        { field: "id", headerName: "ID", flex: 1, align: "center", headerAlign: "center" },
        {
            field: "title",
            headerName: "Tiêu đề",
            flex: 2,
            align: "center",
            headerAlign: "center",
            renderCell: (params) => <StyledLink to={`/admin/post/show/${params.row.id}`}>{params.value}</StyledLink>,
        },
        {
            field: "image",
            headerName: "Hình Ảnh",
            flex: 1,
            align: "center",
            headerAlign: "center",
            renderCell: (params) => (
                <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <img src={urlImage + "post/" + params.value} alt={params.row.title} height={50} width={50} />
                </Box>
            ),
        },
        {
            field: "topic_id",
            headerName: "Chủ đề",
            flex: 1,
            align: "center",
            headerAlign: "center",
        },
        {
            field: "created_at",
            headerName: "Ngày tạo",
            flex: 1,
            align: "center",
            headerAlign: "center",
            renderCell: (params) => format(new Date(params.value), 'dd/MM/yyyy')
        },
        {
            field: "status",
            headerName: "Status",
            flex: 1,
            align: "center",
            headerAlign: "center",
            renderCell: (params) => (
                <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Typography style={makeStyle(params.value)} align="center">
                        {params.value === 1 ? "Xuất bản" : "Không xuất bản"}
                    </Typography>
                </Box>
            ),
        },
        {
            field: "actions",
            headerName: "Actions",
            flex: 1,
            align: "center",
            headerAlign: "center",
            renderCell: (params) => (
                <Stack direction="row" spacing={1} justifyContent="center">
                    <Button component={Link} to={`/admin/post/update/${params.row.id}`}>
                        <EditIcon style={{ cursor: "pointer" }} />
                    </Button>
                    <Button onClick={() => postDelete(params.row.id)}>
                        <DeleteIcon color="error" style={{ cursor: "pointer" }} />
                    </Button>

                </Stack>
            ),
        },
    ];

    const handleClick = (event) => {
        event.preventDefault();
        console.info('You clicked a breadcrumb.');
    };

    const getCurrentPageData = () => {
        const start = currentPage * pageSize;
        const end = start + pageSize;
        return posts.slice(start, end);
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
                <Grid item xs={12} sm={6}>
                    <MainCard content={false}>
                        <FreeSolo />
                    </MainCard>
                </Grid>
                <Grid item xs={12} sm={6} display="flex" justifyContent="flex-end">
                    <Button component={Link} to="/admin/post/create" variant="contained" startIcon={<AddIcon />} sx={{ borderRadius: 2, backgroundColor: green[500], '&:hover': { backgroundColor: green[700] } }}>
                        Thêm
                    </Button>
                </Grid>
            </Grid>
            <MainCard sx={{ mt: 2 }} content={false}>
                <Grid container style={{ height: 400, width: '100%', overflowX: 'auto' }}>
                    <DataGrid
                        rows={getCurrentPageData()}
                        columns={columns}
                        pagination
                        rowHeight={100}
                        pageSize={pageSize}
                        page={currentPage} // DataGrid uses 0-based index
                        paginationMode="client"
                        checkboxSelection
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
                        pageSizeOptions={[4, 8, 12, 16, 100]} // Ensure 100 is included in pageSizeOptions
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

export default MainPost;

