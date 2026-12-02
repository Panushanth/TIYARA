import React from 'react';
import RecordPage from '../../components/RecordPage';
import './Sales.css';
export default function Page(props){return <RecordPage {...props} name="Sales" description="Track quotations, deposits and vehicle sales." fields={[{"name": "Name", "type": "text"}, {"name": "Customer", "type": "text"}, {"name": "Vehicle", "type": "text"}, {"name": "Amount", "type": "number"}, {"name": "Deposit", "type": "number"}, {"name": "Date", "type": "date"}, {"name": "Status", "options": ["Quotation", "Reserved", "Completed", "Cancelled"]}, {"name": "Notes", "type": "textarea"}]} />;}
