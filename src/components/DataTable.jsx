import React from 'react';
import Input from './Input';

const DataTable = ({ columns, data, searchTerm, onSearchChange }) => {
    const filteredData = data.filter(item =>
        Object.values(item).some(val =>
            String(val).toLowerCase().includes(searchTerm.toLowerCase())
        )
    );

    return (
        <div className="datatable">
            <div className="datatable-header">
                <Input
                    placeholder="Search items..."
                    value={searchTerm}
                    onChange={(e) => onSearchChange(e.target.value)}
                />
            </div>
            <div className="table-responsive">
                <table className="table">
                    <thead className="thead">
                        <tr className="tr">
                            {columns.map(col => <th key={col} className="th">{col}</th>)}
                        </tr>
                    </thead>
                    <tbody className="tbody">
                        {filteredData.length > 0 ? (
                            filteredData.map((row, i) => (
                                <tr key={i} className="tr">
                                    {Object.values(row).map((val, j) => (
                                        <td key={j} className="td">{typeof val === 'boolean' ? (val ? 'Yes' : 'No') : val}</td>
                                    ))}
                                </tr>
                            ))
                        ) : (
                            <tr className="tr">
                                <td colSpan={columns.length} className="td" style={{ textAlign: 'center', padding: '2rem' }}>
                                    No records found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default DataTable;
