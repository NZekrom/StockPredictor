import { useState } from 'react'

function MenuBar({ selected_logo, children }) {
  return (
    <div className="container-fluid vh-100 p-0">
      <div className="row h-100 m-0">

        {/* SIDEBAR (FULL HEIGHT) */}
        <div
          className="col-md-2 text-white pt-3 px-0 mx-0"
          style={{ backgroundColor: "#1c2f5c" }}
        >
          <h5 className="mb-4 ps-1">Stock Predictor</h5>

          <a href="/watchlist" className={`ps-2 sidebar-tab py-1 ${selected_logo == 'watchlist' ? 'bg-selected' : ''}`}>
            📊 Watchlist
          </a>
          <a href="/company" className={`ps-2 sidebar-tab py-1 ${selected_logo == 'company' ? 'bg-selected' : ''}`}>
            🏭 Companies
          </a>
          <a href="/history" className={`ps-2 sidebar-tab py-1 ${selected_logo == 'history' ? 'bg-selected' : ''}`}>
            📝 History
          </a>
          {/* <a href="/admin/sector" className={`ps-2 sidebar-tab py-1 ${selected_logo == 'sector' ? 'bg-selected' : ''}`}>
            📈 Sectors
          </a>
          <a href="/admin/industry" className={`ps-2 sidebar-tab py-1 ${selected_logo == 'industry' ? 'bg-selected' : ''}`}>
            📈 Industries
          </a>
          <a href="/admin/notes" className={`ps-2 sidebar-tab py-1 ${selected_logo == 'notes' ? 'bg-selected' : ''}`}>
            📝 Notes
          </a>
          <a href="/admin/dashboard" className={`ps-2 sidebar-tab py-1 ${selected_logo == 'settings' ? 'bg-selected' : ''}`}>
            ⚙ Settings
          </a> */}
        </div>

        {/* MAIN CONTENT */}
        <div className="col-md-10 d-flex flex-column p-0">

          {/* TOP BAR */}
          <div
            className="px-3 py-2 text-end"
            style={{ backgroundColor: "#24478f" }}
          >
            <span
              style={{
                border: "1px solid #595959",
                backgroundColor:
                  selected_logo === "signup" ? "#133f6a" : "#0066cc",
                borderRight: "0px",
              }}
              className="px-2 py-1"
            >
              <a href="/signup" className="normal-link">Signup</a>
            </span>

            <span
              style={{
                border: "1px solid #595959",
                backgroundColor:
                  selected_logo === "login" ? "#133f6a" : "#0066cc",
              }}
              className="px-2 py-1"
            >
              <a href="/login" className="normal-link">Login</a>
            </span>
          </div>

          {/* PAGE CONTENT */}
          <div className="flex-grow-1 p-3 overflow-auto">
            {children}
          </div>

        </div>
      </div>
    </div>
  );
}

export default MenuBar;
