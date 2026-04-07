import React , {Component} from "react";
import FacebookLogin from 'react-facebook-login/dist/facebook-login-render-props'
import { FaFacebook } from "react-icons/fa";

function saveDataToLocal(dataObject, key) {
    dataObject.id = 98;
    const jsonData = JSON.stringify(dataObject);
    localStorage.setItem(key, jsonData);
}

export default class Facebook extends Component {
    
    state = {
        isLoggedIn: false ,
        userID: '',
        name: '',
        email: '',
        picture: ''
    }
    responseFacebook = response => {
        console.log(response);
        saveDataToLocal(response, "user");
        this.setState({
            isLoggedIn: true});
       /* this.setState({
            isLoggedIn: true,
            userID: response.userID,
            name: response.name,
            email: response.email,
            picture: response.picture.data.url
        });*/
    }
    

    componentClicked = () => console.log('clicked');
    render(){
        let fbContent;
        if (this.state.isLoggedIn){
            fbContent = null ;/*(
                <div style={{
                    width: '400px',
                    margin: 'auto',
                    background: '#0c0000',
                    padding: '20px'
                }}>
                    <img src={this.state.picture} alt={this.state.name}/>
                    <h2>Welcome {this.state.name}</h2>
                    Email: {this.state.email}

                </div>
            );*/

        }else {
            fbContent = (
                <FacebookLogin
                appId="7818557378167366"
                autoLoad={false}
                fields="name,email,picture"
                onClick={this.componentClicked}
                callback={this.responseFacebook} 
                render={renderProps => (
                    <div onClick={renderProps.onClick} className="custom-fb-button"><FaFacebook className="facebook-icon"/>Đăng nhập bằng Facebook</div>
                  )}
                />
                

            );
        }
        return <div>{fbContent}</div>
    } 

    
}