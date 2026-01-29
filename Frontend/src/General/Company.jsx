import { useState, useEffect } from 'react'
import axios from "axios"
import MenuBar from './MenuBar'
import Modal from '../Components/Modal'
import BaseTable from '../Components/BaseTable'

let baseUrl = import.meta.env.VITE_PY_URL

function Company() {

    const [sectorList, setSectorList] = useState([])
    const [industryList, setIndustryList] = useState([])
    const [companyList, setCompanyList] = useState([])

    const [filter, setFilter] = useState({
        sector_id: 0,
        industry_id: 0,
        com_name: ''
    })

    const [watchlistTabs, setWatchlistTabs] = useState([])
    const [selectedCompany, setSelectedCompany] = useState(null)

    useEffect(() => {
        fetchSectors()
        fetchCompanies()
    }, [])

    function fetchSectors() {
        axios.get(baseUrl + '/api/fetch-sectors/', {
            withCredentials: true
        }).then(res => {
            if (res.data.success) {
                setSectorList(res.data.sectors)
            }
        })
    }

    function fetchSectorIndustries(sector_id) {
        axios.get(baseUrl + '/api/fetch-industries/' + sector_id + '/', {
            withCredentials: true
        }).then(res => {
            if (res.data.success) {
                setIndustryList(res.data.industries)
            }
        })
    }

    function fetchCompanies() {
        axios.post(
            baseUrl + '/api/fetch-company-list/',
            filter,
            { withCredentials: true }
        ).then(res => {
            if (res.data.success) {
                setCompanyList(res.data.companies)
            }
        })
    }

    function fetchWatchlistTabs() {
        axios.get(baseUrl + '/api/fetch-tabs/', {
            withCredentials: true
        }).then(res => {
            if (res.data.success) {
                setWatchlistTabs(res.data.tabs)
            }
        })
    }

    function addCompanyToWatchlist(tab_id) {
        axios.post(
            baseUrl + '/api/add-company-watchlist/',
            {
                watchlist_id: tab_id,
                company_id: selectedCompany.id
            },
            { withCredentials: true }
        ).then(res => {
            if (res.data.success) {
                bootbox.alert("Company added to watchlist")
                $('#add-watch-list').modal('hide')
            }
        })
    }

    function handleFilterChange(e) {
        const { name, value } = e.target
        setFilter(prev => ({
            ...prev,
            [name]: name.includes('_id') ? Number(value) : value
        }))
    }

    function handleSectorFilterChange(e) {
        const sector_id = Number(e.target.value)

        setFilter(prev => ({
            ...prev,
            sector_id,
            industry_id: 0
        }))

        if (sector_id > 0) {
            fetchSectorIndustries(sector_id)
        } else {
            setIndustryList([])
        }
    }

    function openWatchlistModal(company) {
        setSelectedCompany(company)
        fetchWatchlistTabs()
        $('#add-watch-list').modal('show')
    }

    function viewCompanyDetails(com_id){
        window.open('company/details/' + com_id, '_blank');
    }

    return (
        <MenuBar selected_logo="company">

            <div className="row mb-3">
                <div className="col-md-3">
                    <input
                        className="form-control"
                        placeholder="Search company"
                        name="com_name"
                        value={filter.com_name}
                        onChange={handleFilterChange}
                    />
                </div>

                <div className="col-md-3">
                    <select
                        className="form-select"
                        name="sector_id"
                        value={filter.sector_id}
                        onChange={handleSectorFilterChange}
                    >
                        <option value="0">All Sectors</option>
                        {sectorList.map(sec => (
                            <option key={sec.id} value={sec.id}>
                                {sec.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="col-md-3">
                    <select
                        className="form-select"
                        name="industry_id"
                        value={filter.industry_id}
                        onChange={handleFilterChange}
                        disabled={industryList.length === 0}
                    >
                        <option value="0">All Industries</option>
                        {industryList.map(ind => (
                            <option key={ind.id} value={ind.id}>
                                {ind.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="col-md-3 text-end">
                    <button
                        className="btn btn-violet"
                        onClick={fetchCompanies}
                    >
                        Search
                    </button>
                </div>
            </div>

            <div className="row">
                <BaseTable
                    extra={true}
                    extraName="Watchlist"
                    onExtraClick={openWatchlistModal}
                    onViewClick={viewCompanyDetails}
                    headerArr={[
                        'Name',
                        'Symbol',
                        'Current Price',
                        'Dividend',
                        'Market Cap'
                    ]}
                    bodyArr={[
                        'name',
                        'symbol',
                        'price',
                        'dividend_yield',
                        'market_cap'
                    ]}
                    dataArr={companyList}
                />
            </div>

            <Modal id="add-watch-list" title="Add to Watchlist">
                {watchlistTabs.length === 0 && (
                    <p className="text-muted">No watchlists found</p>
                )}

                <ul className="list-group">
                    {watchlistTabs.map(tab => (
                        <li
                            key={tab.id}
                            className="list-group-item d-flex justify-content-between align-items-center"
                        >
                            {tab.name}
                            <button
                                className="btn btn-sm btn-violet"
                                onClick={() => addCompanyToWatchlist(tab.id)}
                            >
                                Add
                            </button>
                        </li>
                    ))}
                </ul>
            </Modal>

        </MenuBar>
    )
}

export default Company
