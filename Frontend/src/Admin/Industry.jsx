import { useState, useEffect } from 'react'
import axios from "axios";
import MenuBar from './MenuBar';
import Modal from '../Components/Modal';
import BaseTable from '../Components/BaseTable';

let baseUrl = import.meta.env.VITE_PY_URL

function Industry() {

  const [industryObj, setIndustryObj] = useState({name: '', info: ''});
  const [sectorList, setSectorList] = useState([]);
  const [industryList, setIndustryList] = useState([]);

  useEffect (
      () => {
          fetchSectors(),
          fetchIndustries()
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
  
  function fetchIndustries(){
      axios.get(baseUrl + '/api/fetch-industries/', {withCredentials: true,}).then((response) =>{
          if(response.data.success){
              setIndustryList(response.data.industries)
          } else{
              bootbox.alert(response.data.message);
          }
      })
  }

  function handleChange(e) {
      const { name, value } = e.target;

      setIndustryObj(prev => ({
          ...prev,
          [name]: value
      }));
  }

  function newIndustryModal(){
      $('#industry-modal').modal('show')
  }

  function addUpdateIndustry(){
        console.log(industryObj);
        axios.post(baseUrl + '/api/add-industry/',industryObj, {withCredentials: true,}).then((response) =>{
            if(response.data.success){
                $('#industry-modal').modal('hide')
                fetchIndustries();
            }
            bootbox.alert(response.data.message);
        })
    }

  return (
      <MenuBar selected_logo="industry">
        <div className='row'>
            <div className='col-md-12 text-end'>
                <button className='btn btn-sm btn-violet' onClick={() => newIndustryModal()}>Add New</button>
            </div>

            <BaseTable headerArr={['Name', 'Sector', 'Info']} bodyArr={['name', 'sector_name', 'info']} dataArr={industryList}></BaseTable>
        </div>

        <Modal id='industry-modal' title='Add Industry'>
            <div className='row'>
                <div className='col-md-12 form-group'>
                    <label htmlFor="industry_name">Industry</label>
                    <input type="text" name='name' id='industry_name' value={industryObj.name} onChange={handleChange} className='form-control'/>
                </div>

                <div className='col-md-12 form-group mt-3'>
                  <label htmlFor="sector_id">Sector</label>
                  <select className='form-control' name="sector_id" id="sector_id" value={industryObj.sector_id} onChange={handleChange}>
                    <option value="">Select</option>
                    {
                      sectorList.map((sector, idx) => (
                        <option key={idx} value={sector.id}>{sector.name}</option>
                      ))
                    }
                  </select>
                </div>

                <div className='col-md-12 form-group mt-3'>
                    <label htmlFor="industry_info">Information</label>
                    <textarea rows={4} name='info' id='industry_info' value={industryObj.info} onChange={handleChange} className='form-control'/>
                </div>
                <div className='col-md-12 text-end mt-3'>
                    <button className='btn btn-sm btn-outline-secondary' onClick={() => addUpdateIndustry()}>Submit</button>
                </div>
            </div>
        </Modal>
      </MenuBar>
  )
}

export default Industry