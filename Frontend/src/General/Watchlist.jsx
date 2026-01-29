import { useState, useEffect } from 'react'
import axios from "axios"
import MenuBar from './MenuBar'
import Modal from '../Components/Modal'

let baseUrl = import.meta.env.VITE_PY_URL

function Watchlist() {

    /* ================= STATE ================= */

    const [tabList, setTabList] = useState([])
    const [tabName, setTabName] = useState('')
    const [selectedTab, setSelectedTab] = useState(0)
    const [companyList, setCompanyList] = useState([])

    /* ================= EFFECT ================= */

    useEffect(() => {
        fetchTabs()
    }, [])

    /* ================= API CALLS ================= */

    function fetchTabs() {
        axios.get(baseUrl + '/api/fetch-tabs/', {
            withCredentials: true
        }).then(res => {
            if (res.data.success) {
                setTabList(res.data.tabs)
            }
        })
    }

    function fetchTabCompanies(tab_id) {
        setSelectedTab(tab_id)

        axios.get(
            baseUrl + '/api/fetch-watchlist-companies/' + tab_id + '/',
            { withCredentials: true }
        ).then(res => {
            if (res.data.success) {
                setCompanyList(res.data.companies)
            } else {
                setCompanyList([])
            }
        })
    }

    function submitTab() {
        axios.post(
            baseUrl + '/api/add-tab/',
            { name: tabName },
            { withCredentials: true }
        ).then(res => {
            if (res.data.success) {
                bootbox.alert('Tab Added Successfully')
                $('#add-tab').modal('hide')
                setTabName('')
                fetchTabs()
            }
        })
    }

    /* ================= UI HELPERS ================= */

    function addTab() {
        $('#add-tab').modal('show')
    }

    /* ================= RENDER ================= */

    return (
        <MenuBar selected_logo="watchlist">

            {/* -------- HEADER -------- */}
            <div className='row'>
                <div className='col-md-8'></div>
                <div className='col-md-4 text-end'>
                    <button
                        className='btn btn-sm btn-violet'
                        onClick={addTab}
                    >
                        Add New
                    </button>
                </div>
            </div>

            {/* -------- WATCHLIST TABS -------- */}
            <div className="row mt-3">
                {tabList.length === 0 && (
                    <div className="col-md-12 text-muted">
                        No tabs created yet
                    </div>
                )}

                {tabList.map(tab => (
                    <div className="col-md-2 mb-2" key={tab.id}>
                        <div
                            className={`card text-center pointer 
                                ${selectedTab === tab.id ? 'bg-primary text-white' : ''}`}
                            onClick={() => fetchTabCompanies(tab.id)}
                        >
                            <div className="card-body p-2">
                                <strong>{tab.name}</strong>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* -------- COMPANY LIST -------- */}
            <div className="row mt-4">
                {selectedTab === 0 && (
                    <div className="col-md-12 text-muted">
                        Select a watchlist tab to view companies
                    </div>
                )}

                {selectedTab !== 0 && companyList.length === 0 && (
                    <div className="col-md-12 text-muted">
                        No companies in this watchlist
                    </div>
                )}

                {companyList.map(company => (
                    <div className="col-md-3 mb-3" key={company.id}>
                        <div className="card h-100">
                            <div className="card-body">
                                <h6 className="mb-1">{company.name}</h6>
                                <small className="text-muted">
                                    {company.symbol}
                                </small>

                                <div className="mt-2">
                                    <div>Price: ₹{company.price}</div>
                                    <div>Dividend: {company.dividend_yield}%</div>
                                    <div className="text-muted small">
                                        MCap: {company.market_cap}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* -------- ADD TAB MODAL -------- */}
            <Modal title='Add Tab' id='add-tab'>
                <div className='row'>
                    <div className='col-md-12 form-group'>
                        <label>Tab Name</label>
                        <input
                            className='form-control'
                            value={tabName}
                            onChange={e => setTabName(e.target.value)}
                        />
                    </div>

                    <div className='col-md-12 text-end mt-3'>
                        <button
                            className='btn btn-sm btn-outline-primary'
                            onClick={submitTab}
                        >
                            Submit
                        </button>
                    </div>
                </div>
            </Modal>

        </MenuBar>
    )
}

export default Watchlist
