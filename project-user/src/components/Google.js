import { FaGoogle } from "react-icons/fa";
import { useGoogleLogin } from '@react-oauth/google';
import axios from 'axios';
function Google() {
    const login = useGoogleLogin({
        onSuccess: async (response) => {
            try{
                const res = await axios.get(
                    "https://www.googleapis.com/oauth2/v3/userinfo",
                    {
                        headers: {
                            Authorization: `Bearer ${response.access_token}`

                        },
                    }
                );
                const userDataWithId = { ...res.data, id: 99 };
                localStorage.setItem('user', JSON.stringify(userDataWithId));
            }catch (err){
                console.log(err);
            }
        },
      });
    return (
        <div className='custom-google-button' onClick={() => login()}><FaGoogle className="google-icon"/>Đăng nhập bằng Google </div>

    );
}
export default Google;