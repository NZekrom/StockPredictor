function BaseTable({ headerArr = [], bodyArr = [], dataArr = [], extra = false, onExtraClick = () => {}, extraName = 'X', onViewClick = () => {}, onEditClick = () => {}, onDeleteClick = () => {}}) {
  return (
    <table className="table table-hover table-striped">
        <thead>
            <tr>
                {
                    headerArr.map((headerField, idx) => (
                        <th key={idx}>{headerField}</th>
                    ))
                }
                <th></th>
            </tr>
        </thead>

        <tbody>
            {
                dataArr.map((dataObj, index) => (
                    <tr key={index}>
                        {
                            bodyArr.map((bodyField, indx) => (
                                <td key={indx}>{dataObj[bodyField]}</td>
                            ))
                        }
                        <td className="text-end">
                            <button onClick={() => onViewClick(dataObj.id)} className="btn btn-sm btn-outline-primary me-1">View</button>
                            <button onClick={() => onEditClick(dataObj)} className="btn btn-sm btn-outline-warning me-1">Edit</button>
                            <button onClick={() => onDeleteClick(dataObj.id)} className="btn btn-sm btn-outline-danger">Delete</button>
                            {
                                extra ? (
                                    <button className='btn btn-sm btn-outline-secondary ms-1' onClick={() => onExtraClick(dataObj)}>{extraName}</button>
                                ) : (
                                    <span></span>
                                )
                            }

                        </td>
                    </tr>
                ))
            }
        </tbody>
    </table>
  )
}

export default BaseTable