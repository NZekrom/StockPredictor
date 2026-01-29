import { useState, useEffect } from 'react'
import axios from "axios";
import MenuBar from './MenuBar';
import Modal from '../Components/Modal';
import BaseTable from '../Components/BaseTable';

let baseUrl = import.meta.env.VITE_PY_URL

function Notes() {

    useEffect (
        () => {
            fetchSectors(),
            fetchCompanies(),
            fetchIndustries(),
            fetchNotes()
        }, [] 
    )

    const [noteObj, setNoteObj] = useState({note: '', date:'', sector_id: 0, industry_id: 0, company_id: 0, note_type: 0});
    const [sectorList, setSectorList] = useState([]);
    const [industryList, setIndustryList] = useState([]);
    const [companyList, setCompanyList] = useState([]);
    const [noteList, setNoteList] = useState([]);

    function addNewNote(){
        $('#note-modal').modal('show');
    }

    function fetchNotes(){
        axios.get(baseUrl + '/api/fetch-notes/', {withCredentials: true,}).then((response) =>{
            if(response.data.success){
                setNoteList(response.data.notes)
            } else{
                bootbox.alert(response.data.message);
            }
        })
    }
    
    function fetchCompanies(){
        axios.get(baseUrl + '/api/fetch-companies/', {withCredentials: true,}).then((response) =>{
            if(response.data.success){
                setCompanyList(response.data.companies)
            } else{
                bootbox.alert(response.data.message);
            }
        })
    }

    function fetchIndustries(){
        axios.get(baseUrl + '/api/fetch-industries/', {withCredentials: true,}).then((response) =>{
            if(response.data.success){
                setIndustryList(response.data.industries)
            } else{
                bootbox.alert(response.data.message);
            }
        })
    }

    function fetchSectors(){
        axios.get(baseUrl + '/api/fetch-sectors/', {withCredentials: true,}).then((response) =>{
            if(response.data.success){
                setSectorList(response.data.sectors)
            } else{
                bootbox.alert(response.data.message);
            }
        })
    }

    function handleChange(e) {
        const { name, value } = e.target;

        setNoteObj(prev => ({
            ...prev,
            [name]: value
        }));
    }

    function submitNote(){
        axios.post(baseUrl + '/api/add-note/',noteObj, {withCredentials: true,}).then((response) =>{
            if(response.data.success){
                $('#note-modal').modal('hide')
            }
            bootbox.alert(response.data.message);
        })
    }

    return (
        <MenuBar selected_logo="notes">
            <div className='row'>
                <div className='col-md-12 text-end'>
                    <button className='btn btn-violet btn-sm' onClick={() => addNewNote()}>Add Notes</button>
                </div>

                <BaseTable headerArr={['Note', 'Type', 'Company', 'Industry', 'Sector']} bodyArr={['note', 'note_type_display', 'company_name', 'industry_name', 'sector_name']} dataArr={noteList}>
                </BaseTable>
            </div>

            <Modal title='Add Note' id='note-modal' size='modal-xl'>
                <div className='row'>
                    <div className='col-md-4 form-group'>
                        <label htmlFor="company_id">Company</label>
                        <select onChange={handleChange} value={noteObj.company_id} name="company_id" id="company_id" className='form-control'>
                            <option value="">Select</option>
                            {
                                companyList.length > 0 ? (
                                    companyList.map((company_info) => (
                                        <option key={company_info.id} value={company_info.id}>{company_info.name}</option>
                                    ))
                                ) : <option value="">Select</option>

                            }
                            
                        </select>
                    </div>
                    <div className='col-md-4 form-group'>
                        <label htmlFor="sector_id">Sector</label>
                        <select onChange={handleChange} value={noteObj.sector_id} name="sector_id" id="sector_id" className='form-control'>
                            <option value="">Select</option>
                            {
                                sectorList.length > 0 ? (
                                    sectorList.map((sector_info) => (
                                        <option key={sector_info.id} value={sector_info.id}>{sector_info.name}</option>
                                    ))
                                ) : <option value="">Select</option>

                            }
                        </select>
                    </div>
                    <div className='col-md-4 form-group'>
                        <label htmlFor="industry_id">Industry</label>
                        <select onChange={handleChange} value={noteObj.industry_id} name="industry_id" id="industry_id" className='form-control'>
                            <option value="">Select</option>
                            {
                                industryList.length > 0 ? (
                                    industryList.map((industry_info) => (
                                        <option key={industry_info.id} value={industry_info.id}>{industry_info.name}</option>
                                    ))
                                ) : <option value="">Select</option>

                            }
                        </select>
                    </div>
                    <div className='col-md-4 form-group mt-3'>
                        <label htmlFor="note_type">Note Type</label>
                        <select onChange={handleChange} value={noteObj.note_type} name="note_type" id="note_type" className='form-control'>
                            <option value="">Select</option>
                            <option value="1">Info</option>
                            <option value="2">Investment & Funding</option>
                            <option value="3">Buy Reason</option>
                        </select>
                    </div>
                    <div className='col-md-4 form-group mt-3'>
                        <label htmlFor="date">Date</label>
                        <input type="date" onChange={handleChange} value={noteObj.date} name='date' id='date' className='form-control'/>
                    </div>
                    <div className='col-md-12 form-group mt-3'>
                        <label htmlFor="note">Note</label>
                        <textarea onChange={handleChange} value={noteObj.note} name='note' rows={5} id='note' className='form-control'></textarea>
                    </div>

                    <div className='col-md-12 text-end mt-3'>
                        <button className='btn btn-outline-primary' onClick={() => submitNote()}>Submit</button>
                    </div>
                </div>
            </Modal>
        </MenuBar>
    )
}

export default Notes