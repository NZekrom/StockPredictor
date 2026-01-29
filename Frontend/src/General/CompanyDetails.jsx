import { useState, useEffect } from 'react'
import axios from "axios"
import MenuBar from './MenuBar'
import { useParams } from 'react-router-dom'

let baseUrl = import.meta.env.VITE_PY_URL

function CompanyDetails() {
    const { company_id } = useParams()

    const [company, setCompany] = useState(null)
    const [notes, setNotes] = useState([])
    const [trades, setTrades] = useState([])

    useEffect(() => {
        fetchCompanyDetails()
    }, [company_id])

    function fetchCompanyDetails() {
        axios
            .get(`${baseUrl}/api/fetch-company-details/${company_id}/`, {
                withCredentials: true,
            })
            .then(res => {
                if (res.data.success) {
                    setCompany(res.data.company)
                    setNotes(res.data.notes || [])
                    setTrades(res.data.trades || [])
                }
            })
            .catch(err => {
                console.error(err)
            })
    }

    /* ================= HELPERS ================= */

    function groupNotesByType(notes) {
        return {
            info: notes.filter(n => n.note_type === 1),
            investment: notes.filter(n => n.note_type === 2),
            buyReason: notes.filter(n => n.note_type === 3),
        }
    }

    function calculateTradeSummary(trades) {
        let buyQty = 0
        let sellQty = 0
        let totalBuy = 0
        let totalSell = 0

        trades.forEach(t => {
            const amount = t.price * t.quantity

            if (t.trade_type === "buy") {
                buyQty += t.quantity
                totalBuy += amount
            } else {
                sellQty += t.quantity
                totalSell += amount
            }
        })

        const holdingQty = buyQty - sellQty
        const netPnL = totalSell - totalBuy

        return {
            buyQty,
            sellQty,
            holdingQty,
            totalBuy: totalBuy.toFixed(2),
            totalSell: totalSell.toFixed(2),
            netPnL: netPnL.toFixed(2),
        }
    }

    if (!company) {
        return (
            <MenuBar selected_logo="company">
                Loading company details...
            </MenuBar>
        )
    }

    const groupedNotes = groupNotesByType(notes)
    const summary = calculateTradeSummary(trades)

    return (
        <MenuBar selected_logo="company">

            {/* ================= COMPANY OVERVIEW ================= */}
            <h2>{company.name} ({company.symbol})</h2>
            <p>{company.info}</p>

            <div className="row mb-3">
                <div className="col"><b>Price:</b> ₹{company.price}</div>
                <div className="col"><b>Market Cap:</b> {company.market_cap}</div>
                <div className="col"><b>P/E:</b> {company.pe_ratio}</div>
                <div className="col"><b>EPS:</b> {company.eps}</div>
                <div className="col"><b>Dividend Yield:</b> {company.dividend_yield}%</div>
            </div>

            <hr />

            {/* ================= TRADE SUMMARY ================= */}
            <h4>Trade Summary</h4>

            <div className="row mb-3">
                <div className="col">
                    <b>Total Buy (Spent)</b><br />
                    ₹{summary.totalBuy}
                </div>

                <div className="col">
                    <b>Total Sell (Got)</b><br />
                    ₹{summary.totalSell}
                </div>

                <div className="col">
                    <b>Holding Quantity</b><br />
                    {summary.holdingQty}
                </div>

                <div className="col">
                    <b>Net P&amp;L</b><br />
                    <span className={
                        summary.netPnL >= 0 ? "text-success" : "text-danger"
                    }>
                        ₹{summary.netPnL}
                    </span>
                </div>
            </div>

            <hr />

            {/* ================= NOTES ================= */}
            <h4>Company Notes</h4>

            <h5>Info</h5>
            <ul className="list-group mb-3">
                {groupedNotes.info.length ? groupedNotes.info.map(n => (
                    <li key={n.id} className="list-group-item">
                        {n.note}
                        <br />
                        <small className="text-muted">{n.date}</small>
                    </li>
                )) : (
                    <li className="list-group-item text-muted">No info notes</li>
                )}
            </ul>

            <h5>Investment & Funding</h5>
            <ul className="list-group mb-3">
                {groupedNotes.investment.length ? groupedNotes.investment.map(n => (
                    <li key={n.id} className="list-group-item">
                        {n.note}
                        <br />
                        <small className="text-muted">{n.date}</small>
                    </li>
                )) : (
                    <li className="list-group-item text-muted">No investment notes</li>
                )}
            </ul>

            <h5>Buy Reason</h5>
            <ul className="list-group mb-3">
                {groupedNotes.buyReason.length ? groupedNotes.buyReason.map(n => (
                    <li key={n.id} className="list-group-item">
                        {n.note}
                        <br />
                        <small className="text-muted">{n.date}</small>
                    </li>
                )) : (
                    <li className="list-group-item text-muted">No buy reason notes</li>
                )}
            </ul>

            <hr />

            {/* ================= TRADE HISTORY ================= */}
            <h4>Trade History</h4>

            {trades.length ? (
                <table className="table table-striped">
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Type</th>
                            <th>Price</th>
                            <th>Qty</th>
                            <th>Total</th>
                        </tr>
                    </thead>
                    <tbody>
                        {trades.map(t => (
                            <tr key={t.id}>
                                <td>{t.trade_date}</td>
                                <td className={t.trade_type === "buy" ? "text-success" : "text-danger"}>
                                    {t.trade_type.toUpperCase()}
                                </td>
                                <td>₹{t.price}</td>
                                <td>{t.quantity}</td>
                                <td>₹{t.quantity * t.price}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            ) : (
                <p className="text-muted">No trades found</p>
            )}

        </MenuBar>
    )
}

export default CompanyDetails
