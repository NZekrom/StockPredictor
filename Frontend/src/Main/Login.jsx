import { useState } from "react";
import MenuBar from "./MenuBar";
import axios from "axios";
import "../bootstrap";

let baseUrl = import.meta.env.VITE_PY_URL

function Login(){
    const [formData, setFormData] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const submitLoginDetails = async(e) => {
        e.preventDefault();

        const fd = new FormData();
        fd.append("username", formData.username);
        fd.append("password", formData.password);
        
        axios.post(baseUrl + '/api/login/',fd, {withCredentials: true,}).then((response) =>{
            if(response.data.success){
                window.location = '/admin/dashboard';
            } else{
                bootbox.alert(response.data.message);
            }
        })
    }

    return(
        <div className="container-fluid d-flex flex-column" style={{ height: '100vh' }}>
            <MenuBar selected_logo="login" />

            <div className="row flex-grow-1">
                <div className="col-md-8"></div>
                <div className="col-md-4 login-col">
                    <form onSubmit={submitLoginDetails} className="row pt-5">
                        <div className="col-md-2"></div>
                        <div className="col-md-9 form-group">
                            <label>Username</label>
                            <input onChange={handleChange} name="username" type="text" className="form-control" required/>
                        </div>
                        <div className="col-md-2"></div>

                        <div className="col-md-9 form-group mt-3">
                            <label>Password</label>
                            <input onChange={handleChange} name="password" type="password" className="form-control" required/>
                        </div>

                        <div className="col-md-11 text-end mt-4">
                            <button className="btn btn-dark">Login</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Login