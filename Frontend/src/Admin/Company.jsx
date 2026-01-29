import { useState, useEffect } from 'react'
import axios from "axios";
import MenuBar from './MenuBar';
import Modal from '../Components/Modal';
import BaseTable from '../Components/BaseTable';

let baseUrl = import.meta.env.VITE_PY_URL

function Company() {

  const [companyObj, setCompanyObj] = useState({name: '', symbol:'', info: '', isin: '', market_cap: 0, price: 0, volume: 0, pe_ratio: 0, eps: 0, dividend_yield: 0, is_active: true});
  const [sectorList, setSectorList] = useState([]);
  const [comSectorList, setComSectorList] = useState([]);
  const [comIndustryList, setComIndustryList] = useState([]);
  const [industryList, setIndustryList] = useState([]);
  const [companyList, setCompanyList] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState(0);

    useEffect (
        () => {
            fetchSectors(),
            fetchCompanies()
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
    
    function fetchSectorIndustries(sector_id){
        axios.get(baseUrl + '/api/fetch-industries/' + sector_id + '/', {withCredentials: true,}).then((response) =>{
            if(response.data.success){
                setIndustryList(response.data.industries)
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

    function handleChange(e) {
        const { name, value } = e.target;

        setCompanyObj(prev => ({
            ...prev,
            [name]: value
        }));
    }

    function newCompanyModal(){
        $('#company-modal').modal('show')
    }

    function addUpdateCompany(){
        console.log(companyObj);
        axios.post(baseUrl + '/api/add-company/',companyObj, {withCredentials: true,}).then((response) =>{
            if(response.data.success){
                $('#company-modal').modal('hide')
                // fetchCompanies();
            }
            bootbox.alert(response.data.message);
        })
    }

    function addSectorIndustry(com_obj){
        axios.get(baseUrl + '/api/fetch-company-sectors-industries/' + com_obj.id + '/', {withCredentials: true,}).then((response) =>{
            if(response.data.success){
                setComIndustryList(response.data.industry_ids)
                setComSectorList(response.data.sector_ids)
                setSelectedCompany(com_obj.id);
                $('#company-sector-industry').modal('show');
            }
            bootbox.alert(response.data.message);
        })
    }

    function addSectorInCompany(sector_id){
        if(comSectorList.indexOf(sector_id) == -1){
            fetchSectorIndustries(sector_id);
        }

        setComSectorList(prev => {
            const idx = prev.indexOf(sector_id);

            if (idx === -1) {
                return [...prev, sector_id];
            } else {
                return prev.filter(id => id !== sector_id);
            }
        });
    }
    
    function addindustryInCompany(industry_id){
        setComIndustryList(prev => {
            const idx = prev.indexOf(industry_id);

            if (idx === -1) {
                return [...prev, industry_id];
            } else {
                return prev.filter(id => id !== industry_id);
            }
        });
    }

    function submitCompanySectorIndustry(){
        axios.post(baseUrl + '/api/add-company-sector-industry/',{com_id: selectedCompany, sector_ids: comSectorList, industry_ids: comIndustryList}, {withCredentials: true,}).then((response) =>{
            if(response.data.success){
                $('#company-modal').modal('hide')
                // fetchCompanies();
            }
            bootbox.alert(response.data.message);
        })
    }

    return (
        <MenuBar selected_logo="company">
            <div className='row'>
                <div className='col-md-12 text-end'>
                    <button className='btn btn-sm btn-violet' onClick={() => newCompanyModal()}>Add New</button>
                </div>

                <BaseTable extra={true} extraName='S/I' onExtraClick={addSectorIndustry} headerArr={['Name', 'Symbol', 'Current Price', 'Dividend', 'Market Cap']} bodyArr={['name', 'symbol', 'price', 'dividend_yield', 'market_cap']} dataArr={companyList}>
                </BaseTable>
            </div>

            <Modal id='company-modal' title='Add Company' size='modal-lg'>
                <div className='row'>
                    <div className='col-md-6 form-group'>
                        <label htmlFor="company_name">Company</label>
                        <input type="text" name='name' id='company_name' value={companyObj.name} onChange={handleChange} className='form-control'/>
                    </div>

                    <div className='col-md-6 form-group'>
                        <label htmlFor="isin">ISIN Code</label>
                        <input type="text" name='isin' id='isin' value={companyObj.isin} onChange={handleChange} className='form-control'/>
                    </div>

                    <div className='col-md-6 form-group mt-3'>
                        <label htmlFor="symbol">Symbol</label>
                        <input type="text" name='symbol' id='symbol' value={companyObj.symbol} onChange={handleChange} className='form-control'/>
                    </div>

                    <div className='col-md-6 form-group mt-3'>
                        <label htmlFor="market_cap">Market Cap</label>
                        <input type="number" name='market_cap' id='market_cap' value={companyObj.market_cap} onChange={handleChange} className='form-control'/>
                    </div>
                    
                    <div className='col-md-6 form-group mt-3'>
                        <label htmlFor="price">Current Price</label>
                        <input type="number" name='price' id='price' value={companyObj.price} onChange={handleChange} className='form-control'/>
                    </div>
                    
                    <div className='col-md-6 form-group mt-3'>
                        <label htmlFor="volume">Volume</label>
                        <input type="number" name='volume' id='volume' value={companyObj.volume} onChange={handleChange} className='form-control'/>
                    </div>
                    
                    <div className='col-md-6 form-group mt-3'>
                        <label htmlFor="pe_ratio">PE Ratio</label>
                        <input type="number" name='pe_ratio' id='pe_ratio' value={companyObj.pe_ratio} onChange={handleChange} className='form-control'/>
                    </div>
                    
                    <div className='col-md-6 form-group mt-3'>
                        <label htmlFor="eps">EPS</label>
                        <input type="number" name='eps' id='eps' value={companyObj.eps} onChange={handleChange} className='form-control'/>
                    </div>

                    <div className='col-md-6 form-group mt-3'>
                        <label htmlFor="dividend_yield">Dividend Yield</label>
                        <input type="number" name='dividend_yield' id='dividend_yield' value={companyObj.dividend_yield} onChange={handleChange} className='form-control'/>
                    </div>
                    
                    <div className='col-md-6 form-group mt-3'>
                        <label htmlFor="is_active">Is Active</label>
                        <select name='is_active' id='is_active' value={companyObj.is_active} onChange={handleChange} className='form-control'>
                        <option value={true}>True</option>
                        <option value={false}>False</option>
                        </select>
                    </div>

                    <div className='col-md-12 form-group mt-3'>
                        <label htmlFor="company_info">Information</label>
                        <textarea rows={4} name='info' id='company_info' value={companyObj.info} onChange={handleChange} className='form-control'/>
                    </div>
                    <div className='col-md-12 text-end mt-3'>
                        <button className='btn btn-sm btn-outline-secondary' onClick={() => addUpdateCompany()}>Submit</button>
                    </div>
                </div>
            </Modal>

            <Modal id='company-sector-industry' title='Add Sector and Industry' size='modal-xl'>
                <div className='row'>
                    <div className='col-md-12 mb-3' style={{borderBottom: '1px solid white'}}>
                        <h5>Sector</h5>
                    </div>
                    {
                        sectorList.length > 0 ? (
                            sectorList.map((sector_info) => (
                                <div className='col-md-2 d-flex' key={sector_info.id}>
                                    <span style={{borderTopLeftRadius: '8px', borderBottomLeftRadius: '8px'}} onClick={() => addSectorInCompany(sector_info.id)} className={`pointer px-3 pt-1 pb-2 ${comSectorList.includes(sector_info.id) ? 'bg-success' : 'bg-secondary'}`}>{sector_info.name}</span>
                                    <span onClick={() => fetchSectorIndustries(sector_info.id)} className='bg-primary px-2 pb-2 pt-1 pointer' style={{borderBottomRightRadius: '8px', borderTopRightRadius: '8px'}}>+</span>
                                </div>
                            ))
                        ) : <p>xyz</p>
                    }

                    <div className='col-md-12 mt-4 mb-3' style={{borderBottom: '1px solid white'}}>
                        <h5>Industry</h5>
                    </div>

                    {
                        industryList.length > 0 ? (
                            industryList.map((industry_info) => (
                                <div className='col-md-2' key={industry_info.id}>
                                    <span onClick={() => addindustryInCompany(industry_info.id)} className={`pointer px-3 py-1 pb-2 ${comIndustryList.includes(industry_info.id) ? 'bg-success' : 'bg-secondary'}`} style={{borderRadius: '8px'}}>{industry_info.name}</span>
                                </div>
                            ))
                        ) : <p>xyz</p>
                    }
                    
                    <div className='col-md-12 mt-4 text-end' style={{borderTop: '1px solid white'}}>
                        <button onClick={() => submitCompanySectorIndustry()} className='btn btn-primary mt-3'>Submit</button>
                    </div>
                </div>
            </Modal>
        </MenuBar>
    )
}

export default Company