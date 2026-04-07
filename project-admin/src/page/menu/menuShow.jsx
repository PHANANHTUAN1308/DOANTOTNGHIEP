import React, { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { Button, Typography, Table, TableContainer, TableBody, TableRow, TableCell, Paper, Grid, Breadcrumbs, Stack } from '@mui/material';
import { Edit as EditIcon, Delete as DeleteIcon } from '@mui/icons-material';
import menuservice from '../../service/MenuService';
import { format } from 'date-fns';


function MenuShow() {
    const handleDelete = () => {
        // Add your delete logic here
    };
    const { id } = useParams("id");
    const [menu, setMenu] = useState([]);
    useEffect(function () {
        (async function () {
            await menuservice.getById(id).then(function (result) {
                setMenu(result.data.data);
            });
        })();
    }, []);
    const location = useLocation();
    const pathnames = location.pathname.split('/').filter((x) => x);
    function handleClick(event) {
        event.preventDefault();
        console.info('You clicked a breadcrumb.');
    }
    const formatDate = (date) => {
        const parsedDate = new Date(date);

        if (isNaN(parsedDate)) {
            return 'Invalid Date';
        } else {
            return format(parsedDate, 'dd/MM/yyyy');
        }
    };
    return (

        <Paper sx={{ paddingTop: 10, boxShadow: 'none', overflowX: 'hidden', paddingLeft:2, paddingRight:2, width: '100%'  }}>
            <Stack role="presentation" onClick={handleClick}>
                <Breadcrumbs aria-label="breadcrumb" sx={{ textTransform: 'uppercase' }}>
                    {pathnames.map((name, index) => {
                        const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
                        const isLast = index === pathnames.length - 2;
                        return isLast ? (
                            <Typography key={name} color="textPrimary" >{name}</Typography>
                        ) : (
                            <Link key={name} to={routeTo}>
                                {name}
                            </Link>
                        );
                    })}
                </Breadcrumbs>
            </Stack>
            <Typography variant="h6" color="primary">CHI TIẾT TRANG ĐIỀU HƯỚNG</Typography>
            <Grid container justifyContent="flex-end" sx={{ marginBottom: 2 }}>
                <Link to="/admin/menu">
                    <Button variant="contained" color="success" size="small" sx={{ marginRight: 2 }}>
                        Về Danh Sách
                    </Button>
                </Link>
                <Link to={`/admin/menu/update/${menu.id}`}>
                    <Button variant="contained" color="primary" size="small" sx={{ marginRight: 2 }} startIcon={<EditIcon />}>
                        Sửa
                    </Button>
                </Link>
                <Button variant="contained" color="error" size="small" onClick={handleDelete} startIcon={<DeleteIcon />}>
                    Xóa
                </Button>
            </Grid>

            <Grid container spacing={2}>

                <Grid sm={12}>
                    <TableContainer component={Paper}>
                        <Table aria-label="Menu details table">
                            <TableBody>
                                <TableRow>
                                    <TableCell><Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>ID</Typography></TableCell>
                                    <TableCell>{menu.id}</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell><Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>Tên Trang Điều Hướng</Typography></TableCell>
                                    <TableCell>{menu.name}</TableCell>
                                </TableRow>

                                <TableRow>
                                    <TableCell><Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>Đường Dẫn</Typography></TableCell>
                                    <TableCell>{menu.link}</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell><Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>Trang</Typography></TableCell>
                                    <TableCell>{menu.table_id === 1 ? 'Trang Người Dùng' : 'Trang Quản Trị'}</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell><Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>Theo</Typography></TableCell>
                                    <TableCell>{menu.parent_id}</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell><Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>Nhóm</Typography></TableCell>
                                    <TableCell>{menu.type}</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell><Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>Nội Dung</Typography></TableCell>
                                    <TableCell>{menu.content && menu.content.length > 20 ? menu.content.substring(0, 20) + '...' : menu.content}</TableCell>
                                </TableRow>

                                <TableRow>
                                    <TableCell><Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>Ngày Tạo</Typography></TableCell>
                                    <TableCell>{formatDate(menu.created_at)}</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell><Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>Thay Đổi Gần Đây</Typography></TableCell>
                                    <TableCell>{formatDate(menu.updated_at)}</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell><Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>Trạng Thái</Typography></TableCell>
                                    <TableCell>{menu.status === 1 ? 'Xuất bản' : 'Không xuất bản'}</TableCell>
                                </TableRow>
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Grid>
            </Grid>
        </Paper>

    );
}

export default MenuShow;
