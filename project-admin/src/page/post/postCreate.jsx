import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import postservice from "../../service/PostService";
import {
    Breadcrumbs,
    Button,
    FormControl,
    Grid,
    Input,
    InputLabel,
    MenuItem,
    Paper,
    Select,
    Stack,
    TextField,
    Typography,
    useMediaQuery
} from "@mui/material";
import topicservice from "../../service/TopicService";

function PostCreate() {
    const isMobileView = useMediaQuery('(max-width:414px)');
    const navigate = useNavigate();
    const [title, setTitle] = useState('');
    const [detail, setDetail] = useState('');
    const [link, setLink] = useState('');
    const [metakey, setMetakey] = useState('');
    const [metadesc, setMetadesc] = useState('');
    const [topicId, setTopicId] = useState(0); // renamed for consistency
    const [topic, setTopic] = useState([]);
    const [type, setType] = useState(0);
    const [status, setStatus] = useState(1);

    async function postStore(event) {
        event.preventDefault();
        const image = document.querySelector("#image");
        var post = new FormData();
        post.append("title", title);
        post.append("detail", detail);
        post.append("link", link);
        post.append("metakey", metakey);
        post.append("metadesc", metadesc);
        post.append("topic_id", topicId);
        post.append("type", type);
        post.append("status", status);
        if (image.files.length === 0) {
            post.append("image", "");
          }
          else {
            post.append("image", image.files[0]);
          }

        try {
             const response = await postservice.create(post);
                alert(response.data.message);
                navigate("../../admin/post", { replace: true });
        } catch (error) {
            console.error(error.response.data);
            const errorMessage = error.response.data.message
            alert(errorMessage);
        }
    }
    useEffect(function () {
        (async function () {
            await topicservice.getAll().then(function (result) {
                setTopic(result.data.data);
            });
        })();
    }, []);
    const location = useLocation();
    const pathnames = location.pathname.split('/').filter((x) => x);

    function handleClick(event) {
        event.preventDefault();
        console.info('You clicked a breadcrumb.');
    }

    return (
        <>
            <Paper sx={{ paddingTop: 10, boxShadow: 'none', overflowX: 'hidden', paddingLeft: 2, paddingRight: 2, width: '100%' }}>
                <Grid role="presentation" onClick={handleClick}>
                    <Breadcrumbs aria-label="breadcrumb" sx={{ textTransform: 'uppercase' }}>
                        {pathnames.map((name, index) => {
                            const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
                            const isLast = index === pathnames.length - 1;
                            return isLast ? (
                                <Typography key={name} color="textPrimary">{name}</Typography>
                            ) : (
                                <Link key={name} to={routeTo}>
                                    {name}
                                </Link>
                            );
                        })}
                    </Breadcrumbs>
                </Grid>
                <form onSubmit={postStore} method="post" style={{ display: isMobileView ? 'grid' : 'flex', padding: "20px" }}>
                    <Stack className="part1" style={{ flex: "0 0 68%", paddingRight: 20 }}>
                        <TextField
                            label="Tiêu đề"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            fullWidth
                            sx={{ my: 2 }}
                        />
                        <TextField
                            label="Chi tiết"
                            value={detail}
                            onChange={(e) => setDetail(e.target.value)}
                            fullWidth
                            rows={20}
                            multiline
                            sx={{ my: 2 }}
                        />
                       <TextField
                            label="Đường dẫn"
                            value={link}
                            onChange={(e) => setLink(e.target.value)}
                            fullWidth
                            rows={4}
                            sx={{ my: 2 }}
                        />
                        <TextField
                            label="Từ khoá(Meta)"
                            value={metakey}
                            onChange={(e) => setMetakey(e.target.value)}
                            multiline
                            rows={20}
                            fullWidth
                            sx={{ my: 2 }}
                        />
                        <TextField
                            label="Mô tả(Meta)"
                            value={metadesc}
                            onChange={(e) => setMetadesc(e.target.value)}
                            multiline
                            rows={4}
                            fullWidth
                            sx={{ my: 2 }}
                        />
                                        </Stack>
                    <Stack className="part2" style={{ flex: "0 0 30%" }}>
                        <FormControl fullWidth sx={{ my: 2 }}>
                            <InputLabel id="topic">Chủ đề</InputLabel>
                            <Select
                                labelId="topic"
                                value={topicId}
                                label="Topic"
                                onChange={(e) => setTopicId(e.target.value)}
                            >
                                <MenuItem value={0}><Link style={{ textDecoration: "none",}} to="/admin/topic/create">Thêm chủ đề</Link></MenuItem>
                                {topic.map((top, index) => (
                                    <MenuItem key={index} value={top.id}>{top.name}</MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                        <FormControl fullWidth sx={{ my: 2 }}>
                            <InputLabel id="type">Kiểu</InputLabel>
                            <Select
                                labelId="type"
                                value={type}
                                label="Type"
                                onChange={(e) => setType(e.target.value)}
                            >
                                <MenuItem value={0}>Không</MenuItem>
                                <MenuItem value={1}>Kiểu 1</MenuItem>
                                <MenuItem value={2}>Kiểu 2</MenuItem>
                            </Select>
                        </FormControl>
                        <InputLabel htmlFor="image" enctype="multipart/form-data"
 sx={{ my: 2 }}>Hình ảnh</InputLabel>
                        <Input
                            type="file"
                            id="image"
                            fullWidth
                            inputProps={{ accept: 'image/*' }}
                        />
                        <FormControl fullWidth sx={{ my: 2 }}>
                            <InputLabel htmlFor="status">Trạng thái</InputLabel>
                            <Select
                                labelId="status"
                                value={status}
                                label="Status"
                                onChange={(e) => setStatus(e.target.value)}
                            >
                                <MenuItem value={1}>Xuất bản</MenuItem>
                                <MenuItem value={2}>Không xuất bản</MenuItem>
                            </Select>
                        </FormControl>
                        <Button variant="contained" color="primary" type="submit">Save</Button>
                    </Stack>
                </form>
            </Paper>
        </>
    );
}

export default PostCreate;

