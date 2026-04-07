import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { Button, Typography, Paper, Grid, Breadcrumbs, TextField, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Box, Stack, Table, TableRow, TableCell, TableHead, TableBody, useTheme } from '@mui/material';
import { Edit as EditIcon, Delete as DeleteIcon } from '@mui/icons-material';
import contactservice from '../../service/ContactService'
import { format } from 'date-fns';
import emailjs from "@emailjs/browser";
import CheckIcon from '@mui/icons-material/Check';

function ContactShow() {
    const { id } = useParams();
    const [contact, setContact] = useState([]);
    const [statusDelete, setStatusDelete] = useState([]);
    const [open, setOpen] = useState(false);
    const [emailContent, setEmailContent] = useState("");
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState(0);
    const navigate = useNavigate();
     const theme = useTheme();
    const fetchContactDetail = async () => {
        try {
            const response = await contactservice.getById(id);
            setContact(response.data.data);
            setEmail(response.data.data.email);
            setStatus(response.data.data.status);
        } catch (error) {
            console.error('Error fetching contact details:', error);
        }
    };

    async function updateStatus(newStatus) {
        try {
            const response = await contactservice.ups({ status: newStatus }, id);
            setStatus(newStatus);
            alert(response.data.message);
            navigate(`../admin/contact/show/${contact.id}`);
        } catch (error) {
            console.error('Cập nhật trạng thái thất bại:', error);
        }
    }

    useEffect(() => {
        fetchContactDetail();
    }, [statusDelete]);

    const contactDelete = (id) => {
        contactservice.remove(id)
            .then(res => {
                setStatusDelete(res.data.data.id);
                alert(res.data.message);
                navigate('/admin/contact', { replace: true });
            })
            .catch(error => {
                console.error('Error:', error);
            });
    };

    const handleDelete = () => {
        contactDelete(id);
    };

    const location = useLocation();
    const pathnames = location.pathname.split('/').filter((x) => x);

    const handleClick = (event) => {
        event.preventDefault();
        console.info('You clicked a breadcrumb.');
    };

    const formatDate = (date) => {
        const parsedDate = new Date(date);
        if (isNaN(parsedDate)) {
            return 'Invalid Date';
        } else {
            return format(parsedDate, 'dd/MM/yyyy');
        }
    };

    const handleClickOpen = () => {
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };
    const rollback = () => {
        window.location.href('/admin/contact', { replace: true });
    };
    const handleSendMail = (e) => {
        e.preventDefault();
        console.log('Send email with content:', emailContent);
        console.log('Send for:', contact.name);
        console.log('Send with email:', contact.email);

        // Your EmailJS service ID, template ID, and Public Key
        const serviceId = 'service_stxlo51';
        const templateId = 'template_1yhl2sl';
        const publicKey = '9PouI6d-uFcNJ4nat';

        // Create a new object that contains dynamic template params
        const templateParams = {
            from_name: name,
            from_email: email,
            to_name: contact.name,
            to_email: contact.email,
            message: emailContent,
            multi: ["stareques@gmail.com", "at1308031@gmail.com"]
        };

        // Send the email using EmailJS
        emailjs.send(serviceId, templateId, templateParams, publicKey)
            .then((response) => {
                console.log('Email sent successfully!', response);
                setName('');
                setEmail('');
                setEmailContent('');
            })
            .catch((error) => {
                console.error('Error sending email:', error);
            });
        setOpen(false);
    };

    return (
        <Paper sx={{ paddingTop: 10, boxShadow: 'none', overflowX: 'hidden', paddingLeft: 2, paddingRight: 2, width: '100%' }}>
            <Grid role="presentation" onClick={handleClick}>
            <Breadcrumbs aria-label="breadcrumb" sx={{ textTransform: 'uppercase', color: theme.palette.text.primary }}>
                    {pathnames.map((name, index) => {
                        const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
                        const isLast = index === pathnames.length - 1;
                        const breadcrumbName = routeTo.includes("show") ? routeTo.split("/").pop() : name;
                        return isLast ? (
                            <Typography key={name} color="textPrimary">{breadcrumbName}</Typography>
                        ) : (
                            <Link
                                key={name} to={routeTo} style={{ textDecoration: 'none', color: theme.palette.text.primary }}>
                                {name}
                            </Link>
                        );
                    })}
                </Breadcrumbs>
            </Grid>

            <Grid container justifyContent="flex-end" >
 
                    <Button variant="contained" color="success" size="small"  onClick={rollback} sx={{ marginRight: 2 }}>
                        Về Danh Sách
                    </Button>
               
                <Button variant="contained" color="primary" size="small" sx={{ marginRight: 2 }} startIcon={<EditIcon />} onClick={handleClickOpen}>
                    Viết Mail
                </Button>
                <Button variant="contained" color="error" onClick={handleDelete} size="small" startIcon={<DeleteIcon />}>
                    Xóa
                </Button>
            </Grid>
            <Grid item xs={12} sx={{textAlign:'right', paddingLeft:2,paddingTop:2,paddingBottom:2}}>
                        {contact.status && contact.status === 1 ? (
                    <Button variant="contained" color="secondary" size="small"  endIcon={<CheckIcon />} onClick={() => updateStatus()}>
                        <Typography>Đã đọc </Typography>
                    </Button>
                ) : (
                    <Button variant="contained" color="primary" size="small" sx={{ marginRight: 2 }} onClick={() => updateStatus()}>
                        <Typography>Chưa đọc</Typography>
                    </Button>
                )}
                        </Grid>
            <Stack>
                <Typography variant="h4" style={{ textAlign: "center" }}>
                Chi Tiết Liên Hệ
            </Typography></Stack>
            <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                <Box sx={{  border:2, width: '90%', borderRadius: "8px" ,padding:2}}>
                <Stack sx={{ padding: 2, bgcolor: 'info.main', borderRadius: "8px 8px 8px 8px", boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)" }}>
                        <Table>
                            <TableRow >
                                <TableCell >
                                    <Typography variant="h4" sx={{ fontWeight: "bold" }}>Tiêu Đề: {contact.title}</Typography>
                                    <Typography variant="body2">{contact.created_at && formatDate(contact.created_at)}</Typography>
                                </TableCell>
                            </TableRow>

                        </Table>
                    </Stack>
                    <Stack spacing={2} sx={{ marginTop: 2, maxHeight: "100%" }}>
    <Grid item xs={6} sx={{ borderRadius: "8px", boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)" }}>
        <Table>
            <TableHead sx={{ bgcolor: 'info.main', boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)" }}>
                <TableRow>
                    <TableCell sx={{ fontWeight: "bold" }}><Typography variant="body2" sx={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>Tên người gửi</Typography></TableCell>
                </TableRow>
            </TableHead>
            <TableBody>
                <TableRow>
                    <TableCell>
                        <Typography variant="body2" sx={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>Tên người gửi: {contact.name}</Typography>
                    </TableCell>
                </TableRow>
            </TableBody>
        </Table>
    </Grid>
    <Grid item xs={6} sx={{ borderRadius: "8px", boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)" }}>
        <Table>
            <TableHead sx={{ bgcolor: 'info.main', boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)" }}>
                <TableRow>
                    <TableCell sx={{ fontWeight: "bold" }}><Typography variant="body2" sx={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>Email</Typography></TableCell>
                </TableRow>
            </TableHead>
            <TableBody>
                <TableRow>
                    <TableCell >
                        <Typography variant="body2" sx={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>Email: {contact.email}</Typography>
                    </TableCell>
                </TableRow>
            </TableBody>
        </Table>
    </Grid>
</Stack>
                    <Stack item xs={6} sx={{ height:'auto'}}>
                    <Table>
                            <TableHead sx={{ bgcolor: 'info.main', boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)" }}>
                                    <TableRow>
                                        <TableCell sx={{ fontWeight: "bold",textAlign:'center' }}><Typography sx={{ fontWeight: "bold"}}>Nội dung</Typography></TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableRow>
                                <TableCell spacing={2}>
                            <Typography variant="body1">{contact.content}</Typography>
                            </TableCell>
                            </TableRow>
                            </Table>   
                        </Stack>
                       
                </Box>
            </Box>
            <Dialog open={open} onClose={handleClose}>
                <DialogTitle>Gửi Mail</DialogTitle>
                <DialogContent>
                    <DialogContentText>
                        Vui lòng điền nội dung email để gửi cho khách hàng {contact.name}.
                    </DialogContentText>
                    <form className='contact_form' onSubmit={handleSendMail}>
                        <TextField
                            className='to_name'
                            id='to_name'
                            margin="dense"
                            type="text"
                            fullWidth
                            variant="outlined"
                            value={contact.name}
                            disabled
                        />
                        <TextField
                            className='customer'
                            id='customer'
                            margin="dense"
                            type="email"
                            fullWidth
                            variant="outlined"
                            value={contact.email}
                            disabled
                        />
                        <TextField
                            className='message'
                            id='message'
                            margin="dense"
                            label="Nội Dung"
                            type="text"
                            fullWidth
                            multiline
                            rows={4}
                            variant="outlined"
                            value={emailContent}
                            onChange={(e) => setEmailContent(e.target.value)}
                        />
                        <DialogActions>
                            <Button onClick={handleClose} color="primary">
                                Hủy
                            </Button>
                            <Button type='submit' color="primary">
                                Gửi
                            </Button>
                        </DialogActions>
                    </form>
                </DialogContent>
            </Dialog>
        </Paper>
    );
}

export default ContactShow;

