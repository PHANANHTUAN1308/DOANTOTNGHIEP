import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";

import { Breadcrumbs, Button, FormControl, Grid, Input, InputLabel, MenuItem, Paper, Select, Stack, TextField, Typography, useMediaQuery } from "@mui/material";
import topicservice from "../../service/TopicService";
function TopicUpdate() {

    const isMobileView = useMediaQuery('(max-width:414px)');
    const navigate = useNavigate();
    const { id } = useParams("id");
    const [name, setName] = useState('');
    const [metakey, setMetakey] = useState('');
    const [metadesc, setMetadesc] = useState('');
    const [description, setDescription] = useState('');
    const [parent_id, setParentId] = useState(0);
    const [status, setStatus] = useState(1);
    const [topics, setTopic] = useState([]);
    useEffect(function(){
        (async function(){
            await topicservice.getById(id).then(function(result)
            {
                const tmp=result.data.data  ;
                setName(tmp.name)
                setDescription(tmp.description)
                setMetakey(tmp.metakey)
                setMetadesc(tmp.metadesc)
                setStatus(tmp.status)
            });
        })();
    },[id]);
    useEffect(function () {
        (async function () {
          await topicservice.getAll()
            .then(function (result) {
                setTopic(result.data.data);
            }
            );
        })();
      }, []);
    async function topicUpdate(event) {
        event.preventDefault();
        var topic = new FormData();
        const image = document.querySelector("#image");
        topic.append("name", name);
        topic.append("metakey", metakey);
        topic.append("metadesc", metadesc);
        topic.append("description", description);
        topic.append("parent_id", parent_id);
        topic.append("status", status);
        if (image.files.length === 0) {
            topic.append("image", "");
          }
          else {
            topic.append("image", image.files[0]);
          }
        try{
            await topicservice.update(topic,id).then(function (res) {
                alert(res.data.message);
                navigate("../../admin/topic", { replace: true });
            });
        }
        catch (error) {
            console.error(error.response.data);
                const errorMessage = error.response.data.message
                alert(errorMessage);}
    }
    const location = useLocation();
    const pathnames = location.pathname.split('/').filter((x) => x);
    function handleClick(event) {
        event.preventDefault();
        console.info('You clicked a breadcrumb.');
    }

    return (
        <>
            <Paper sx={{ paddingTop: 10, boxShadow: 'none', overflowX: 'hidden', paddingLeft:2, paddingRight:2, width: '100%'  }}>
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
                <form onSubmit={topicUpdate} method="post" style={{ display: isMobileView ? 'grid' : 'flex', padding: "20px" }}>
                    <Stack className="part1" style={{ flex: " 0 0 68%", paddingRight: 20 }}>
                        <TextField
                            label="Tên chủ đề"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            fullWidth
                            
                            sx={{ my: 2 }}
                        />
                        <TextField
                            label="Mô tả "
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            
                            multiline
                            rows={4}
                            fullWidth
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
                                value={parent_id}
                                label="Danh mục"
                                onChange={(e) => setParentId(e.target.value)}
                                
                            >
                                {topics.map((topic, index) => (
                                    <MenuItem key={index} value={topic.id}>{topic.name}</MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                        <InputLabel htmlFor="image"  enctype="multipart/form-data" sx={{ my: 2 }}>Hình đại diện</InputLabel>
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
                                
                                <MenuItem value={1}>Xuất bản</MenuItem>
                                <MenuItem value={0}>Không xuất bản</MenuItem>
                            </Select>
                        </FormControl>
                        <Button variant="contained" color="primary" type="submit">Save</Button>
                    </Stack>


                </form >

            </Paper>
        </>
    );
}

export default TopicUpdate;