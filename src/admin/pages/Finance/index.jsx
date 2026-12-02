import React from 'react';
import RecordPage from '../../components/RecordPage';
import './Finance.css';
export default function Page(props){return <RecordPage {...props} name="Finance" description="Configure financing plans and estimate installments." fields={[{"name": "Name", "type": "text"}, {"name": "Interest rate", "type": "number"}, {"name": "Deposit percent", "type": "number"}, {"name": "Months", "type": "number"}, {"name": "Status", "options": ["Active", "Inactive"]}]} />;}
