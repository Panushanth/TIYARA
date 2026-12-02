import React from 'react';
import RecordPage from '../../components/RecordPage';
import './Enquiries.css';
export default function Page(props){return <RecordPage {...props} name="Enquiries" description="Manage incoming leads and customer messages." fields={[{"name": "Name", "type": "text"}, {"name": "Phone", "type": "text"}, {"name": "Email", "type": "email"}, {"name": "Vehicle", "type": "text"}, {"name": "Message", "type": "textarea"}, {"name": "Status", "options": ["New", "Contacted", "Closed"]}, {"name": "Follow up", "type": "date"}]} />;}
