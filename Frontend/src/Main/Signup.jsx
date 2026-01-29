import { useState } from "react";
import axios from "axios";
import MenuBar from "./MenuBar";
import "../bootstrap";

let baseUrl = import.meta.env.VITE_PY_URL

function Signup(){
    const [formData, setFormData] = useState({
        first_name: "",
        last_name: "",
        username: "",
        email: "",
        mobile: "",
        password: "",
        confirm_password: ""
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const submitSignupDetails = async(e) => {
        e.preventDefault();
        console.log(formData.password);

        if (formData.password !== formData.confirm_password) {
            bootbox.alert("Passwords do not match");
            return;
        }

        const fd = new FormData();
        fd.append("first_name", formData.first_name);
        fd.append("last_name", formData.last_name);
        fd.append("username", formData.username);
        fd.append("email", formData.email);
        fd.append("mobile", formData.mobile);
        fd.append("password", formData.password);
        
        axios.post(baseUrl + '/api/signup/',fd).then((response) =>{
            if(response.data.success){
                window.location.href = '/login';
            }
        })
    }

    return(
        <div className="container-fluid d-flex flex-column" style={{ height: '100vh' }}>
            <MenuBar selected_logo="signup" />

            <div className="row flex-grow-1">

                <div className="col-md-5"></div>
                <form onSubmit={submitSignupDetails} className="col-md-7 login-col">
                    <div className="row pt-5">
                        <div className="col-md-1"></div>
                        <div className="col-md-5 form-group">
                            <label>First Name <span className="red">*</span></label>
                            <input type="text" className="form-control" onChange={handleChange} name='first_name' required/>
                        </div>

                        <div className="col-md-5 form-group">
                            <label>Last Name</label>
                            <input className="form-control" onChange={handleChange} name='last_name'/>
                        </div>
                    </div>
                    <div className="row pt-3">
                        <div className="col-md-1"></div>
                        <div className="col-md-5 form-group">
                            <label>User Name <span className="red">*</span></label>
                            <input type="text" className="form-control" onChange={handleChange} name='username' required/>
                        </div>
                    </div>
                    <div className="row pt-3">
                        <div className="col-md-1"></div>
                        <div className="col-md-5 form-group">
                            <label>Email <span className="red">*</span></label>
                            <input type="email" className="form-control" onChange={handleChange} name='email' required/>
                        </div>

                        <div className="col-md-5 form-group">
                            <label>Mobile</label>
                            <input type="number" className="form-control" onChange={handleChange} name='mobile'/>
                        </div>
                    </div>
                    <div className="row pt-3">
                        <div className="col-md-1"></div>
                        <div className="col-md-5 form-group">
                            <label>Password <span className="red">*</span></label>
                            <input type="password" className="form-control" onChange={handleChange} name='password' required/>
                        </div>

                        <div className="col-md-5 form-group">
                            <label>Confirm Password <span className="red">*</span></label>
                            <input className="form-control" onChange={handleChange} name='confirm_password' required/>
                        </div>
                    </div>

                    <div className="row">
                        <div className="col-md-11 text-end mt-4">
                            <button type="submit" className="btn btn-dark">Login</button>
                        </div>
                    </div>
                </form>
            </div>

        </div>
    )
}

export default Signup