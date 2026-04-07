import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import postservice from "../../service/PostService";
import topicservice from "../../service/TopicService";
import { Breadcrumbs, Button, FormControl, FormLabel, Input, InputLabel, MenuItem, Paper, Select, Stack, TextField, Typography, useMediaQuery } from "@mui/material";

function PostUpdate() {
    const { id } = useParams();
    const [title, setTitle] = useState('');
    const [detail, setDetail] = useState('');
    const [link, setLink] = useState('');
    const [metakey, setMetakey] = useState('');
    const [metadesc, setMetadesc] = useState('');
    const [topicId, setTopicId] = useState(0); // renamed for consistency
    const [topic, setTopic] = useState([]);
    const [type, setType] = useState(0);
    const [status, setStatus] = useState(1);

    useEffect(function () {
        (async function () {
            await topicservice.getAll().then(function (result) {
                setTopic(result.data.data);
            });

            await postservice.getById(id).then(function (result) {
                const post = result.data.data;
                setTitle(post.title);
                setLink(post.link);
                setMetakey(post.metakey);
                setMetadesc(post.metadesc);
                setDetail(post.detail);
                setType(post.type);
                setTopicId(post.topicId);
                setStatus(post.status);
            });
        })();
    }, [id]);

    const navigate = useNavigate();

    async function postEdit(event) {
        event.preventDefault();
        const image = document.querySelector("#image");
        var post = new FormData();
        post.append("title", title);
        post.append("link",link);
        post.append("metakey", metakey);
        post.append("metadesc", metadesc);
        post.append("detail", detail);
        post.append("type", type);
        post.append("topicId", topicId);
        post.append("status", status);
        if (image.files.length === 0) {
            post.append("image", "");
        } else {
            post.append("image", image.files[0]);
        }

        try{
            await postservice.update(post, id).then(function (res) {
                alert(res.data.message);
                navigate('/admin/post', { replace: true });
            });
    
        }
        catch (error) {
        console.error(error.response.data);
            const errorMessage = error.response.data.message
            alert(errorMessage);}
    }

    const location = useLocation();
    const pathnames = location.pathname.split('/').filter((x) => x);

    const isMobileView = useMediaQuery('(max-width:414px)');

    function handleClick(event) {
        event.preventDefault();
        console.info('You clicked a breadcrumb.');
    }

    return (
        <>
            <Paper sx={{ paddingTop: 10, boxShadow: 'none', overflowX: 'hidden', paddingLeft: 2, paddingRight: 2, width: '100%' }}>
                <Stack role="presentation" onClick={handleClick}>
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
                </Stack>
                <form onSubmit={postEdit} method="post" style={{ display: isMobileView ? 'grid' : 'flex', padding: "20px" }}>
                <Stack className="part1" style={{ flex: " 0 0 68%", paddingRight: 20 }}>
                    
                        <TextField
                            label="Mô tả "
                            value={detail}
                            onChange={(e) => setDetail(e.target.value)}
                            
                            multiline
                            rows={4}
                            fullWidth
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
                            label="Từ khóa"
                            value={metakey}
                            onChange={(e) => setMetakey(e.target.value)}
                            
                            multiline
                            rows={4}
                            fullWidth
                            sx={{ my: 2 }}
                        />
                        <TextField
                            label="Từ khoá mô tả"
                            value={metadesc}
                            onChange={(e) => setMetadesc(e.target.value)}
                            
                            multiline
                            rows={4}
                            fullWidth
                            sx={{ my: 2 }}
                        /></Stack>

                    <Stack className="part2" style={{ flex: " 0 0 30%" }}>
                        <FormControl fullWidth sx={{ my: 2 }}>
                            <InputLabel id="parent_id">Chủ đề </InputLabel>
                            <Select
                                labelId="parent_id"
                                value={topicId}
                                label="Danh mục"
                                onChange={(e) => setTopic(e.target.value)}
                                
                            >
                                {topic.map((topic, index) => (
                                    <MenuItem key={index} value={topic.id}>{topic.name}</MenuItem>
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
                        <InputLabel htmlFor="image" sx={{ my: 2 }}>Hình đại diện</InputLabel>
                        <Input
                            type="file"
                            id="image"
                            fullWidth
                            
                            inputProps={{ multiple: true }}
                        />
                        <FormControl fullWidth sx={{ my: 2 }}>
                            Trạng thái
                            <InputLabel htmlFor="status"></InputLabel>
                            <Select
                                value={status}
                                onChange={(e) => setStatus(e.target.value)}
                                
                            >
                                <MenuItem value="1">1</MenuItem>
                                <MenuItem value="2">2</MenuItem>
                            </Select>
                        </FormControl>
                        <Button variant="contained" color="primary" type="submit">Save</Button>
                    </Stack>

                </form>
            </Paper>
        </>
    );
}

export default PostUpdate;

