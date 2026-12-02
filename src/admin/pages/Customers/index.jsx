import React from 'react';
import RecordPage from '../../components/RecordPage';
import './Customers.css';
export default function Page(props){return <RecordPage {...props} name="Customers" description="Manage customer profiles and follow-ups." fields={[{"name": "Name", "type": "text"}, {"name": "Phone", "type": "text"}, {"name": "Email", "type": "email"}, {"name": "Address", "type": "text"}, {"name": "Follow up", "type": "date"}, {"name": "Status", "options": ["New", "Active", "Inactive"]}, {"name": "Notes", "type": "textarea"}]} />;}
