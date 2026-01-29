import { useState, useEffect } from 'react'
import axios from "axios";
import MenuBar from './MenuBar';
import Modal from '../Components/Modal';
import BaseTable from '../Components/BaseTable';

let baseUrl = import.meta.env.VITE_PY_URL

function Sector() {

    const [sectorObj, setSectorObj] = useState({name: '', info: ''});
    const [sectorList, setSectorList] = useState([]);

    useEffect (
        () => {
            fetchSectors()
        }, [] 
    )

    function fetchSectors(){
        axios.get(baseUrl + '/api/fetch-sectors/', {withCredentials: true,}).then((response) =>{
            if(response.data.success){
                setSectorList(response.data.sectors)
            } else{
                bootbox.alert(response.data.message);
            }
        })
    }

    function newSectorModal(){
        $('#sector-modal').modal('show')
    }

    function handleChange(e) {
        const { name, value } = e.target;

        setSectorObj(prev => ({
            ...prev,
            [name]: value
        }));
    }

    function addUpdateSector(){
        console.log(sectorObj);
        axios.post(baseUrl + '/api/add-sector/',sectorObj, {withCredentials: true,}).then((response) =>{
            if(response.data.success){
                $('#sector-modal').modal('hide')
                fetchSectors();
            }
            bootbox.alert(response.data.message);
        })
    }

  return (
      <MenuBar selected_logo="sector">
        <div className='row'>
            <div className='col-md-12 text-end'>
                <button className='btn btn-sm btn-violet' onClick={() => newSectorModal()}>Add New</button>
            </div>

            <BaseTable headerArr={['Name', 'Info']} bodyArr={['name', 'info']} dataArr={sectorList}></BaseTable>
        </div>

        <Modal id='sector-modal' title='Add Sector'>
            <div className='row'>
                <div className='col-md-12 form-group'>
                    <label htmlFor="sector_name">Sector</label>
                    <input type="text" name='name' id='sector_name' value={sectorObj.name} onChange={handleChange} className='form-control'/>
                </div>
                <div className='col-md-12 form-group mt-3'>
                    <label htmlFor="sector_info">Information</label>
                    <textarea rows={4} name='info' id='sector_info' value={sectorObj.info} onChange={handleChange} className='form-control'/>
                </div>
                <div className='col-md-12 text-end mt-3'>
                    <button className='btn btn-sm btn-outline-secondary' onClick={() => addUpdateSector()}>Submit</button>
                </div>
            </div>
        </Modal>
      </MenuBar>
  )
}

export default Sector