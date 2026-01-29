import { useState, useEffect } from 'react'
import axios from "axios";
import AsyncSelect from 'react-select/async'
import MenuBar from './MenuBar';
import Modal from '../Components/Modal'
import BaseTable from '../Components/BaseTable'

let baseUrl = import.meta.env.VITE_PY_URL

function Dashboard() {

    const [tradeObj, setTradeObj] = useState({});
    const [selectedCompany, setSelectedCompany] = useState(null);
    const [tradeSummary, setTradeSummary] = useState([]);

    useEffect(() => {
        fetchTradeSummary();
    }, []);

    function fetchTradeSummary() {
        axios.get(baseUrl + "/api/fetch-trade-summary/", {
            withCredentials: true
        }).then(res => {
            setTradeSummary(res.data);
        });
    }

    function addNewRecord(){
        $('#history-modal').modal('show');
    }

    function handleChange(e) {
        const { name, value } = e.target;

        setTradeObj(prev => ({
            ...prev,
            [name]: value
        }));
    }

    const handleCompanyChange = (selected) => {
        setSelectedCompany(selected);   // 👈 REQUIRED

        setTradeObj(prev => ({
            ...prev,
            company_id: selected.value
        }));
    };


    const loadCompanies = async (inputValue) => {
        if (!inputValue) return [];

        const res = await axios.get(
            `${baseUrl}/api/search-companies/?q=${inputValue}`
        );

        return res.data;
    };

    function submitTradeRecord(){
        axios.post(baseUrl + '/api/add-trade-histroy/',tradeObj, {withCredentials: true,}).then((response) =>{
            if(response.data.success){
                $('#history-modal').modal('hide')
            }
            bootbox.alert(response.data.message);
        })
    }

    return (
        <MenuBar selected_logo="history">
            <div className='row'>
                <div className='col-md-12 text-end'>
                    <button className='btn btn-sm btn-violet' onClick={addNewRecord}>Add New</button>
                </div>

                <table className="table table-bordered table-hover mt-4">
                    <thead>
                        <tr>
                            <th>Company</th>
                            <th>Qty</th>
                            <th>Buy Value</th>
                            <th>Sell Value</th>
                            <th>Current Price</th>
                            <th>P & L</th>
                        </tr>
                    </thead>
                    <tbody>
                        {tradeSummary.map((row, idx) => (
                            <tr key={idx}>
                                <td>{row.company} ({row.symbol})</td>
                                <td>{row.holding_qty}</td>
                                <td>₹ {row.buy_value.toFixed(2)}</td>
                                <td>₹ {row.sell_value.toFixed(2)}</td>
                                <td>₹ {row.current_price.toFixed(2)}</td>
                                <td
                                    className={
                                        row.pnl >= 0 ? "text-success fw-bold" : "text-danger fw-bold"
                                    }
                                >
                                    ₹ {row.pnl.toFixed(2)}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

            </div>

            <Modal id='history-modal' title='Trade Record' size='modal-lg'>
                <div className='row'>

                    <div className='col-md-12 mb-3'>
                        <AsyncSelect
                            cacheOptions
                            defaultOptions
                            placeholder="Search company..."
                            value={selectedCompany}
                            loadOptions={loadCompanies}
                            onChange={handleCompanyChange}
                        />
                    </div>

                    <div className="col-md-6 form-group mb-3">
                        <label className="form-label">Buy / Sell</label>
                        <select
                            className="form-select"
                            name="trade_type"
                            value={tradeObj.trade_type || ""}
                            onChange={handleChange}
                        >
                            <option value="">Select</option>
                            <option value="buy">Buy</option>
                            <option value="sell">Sell</option>
                        </select>
                    </div>

                    <div className="col-md-6 form-group mb-3">
                        <label className="form-label">Date</label>
                        <input
                            type="date"
                            className="form-control"
                            name="trade_date"
                            value={tradeObj.trade_date || ""}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="col-md-6 form-group">
                        <label className="form-label">Price</label>
                        <input
                            type="number"
                            step="0.01"
                            className="form-control"
                            name="price"
                            value={tradeObj.price || ""}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="col-md-6 form-group">
                        <label className="form-label">Quantity</label>
                        <input
                            type="number"
                            className="form-control"
                            name="quantity"
                            value={tradeObj.quantity || ""}
                            onChange={handleChange}
                        />
                    </div>

                    <div className='col-md-12 text-end mt-3'>
                        <button className='btn btn-outline-success btn-sm' onClick={submitTradeRecord}>Submit</button>
                    </div>
                </div>
            </Modal>
        </MenuBar>
    )
}

export default Dashboard