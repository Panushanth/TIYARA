import React from 'react';
import RecordPage from '../../components/RecordPage';
import './Bookings.css';
export default function Page(props){return <RecordPage {...props} name="Bookings" description="Schedule test drives and appointments." fields={[{"name": "Name", "type": "text"}, {"name": "Vehicle", "type": "text"}, {"name": "Phone", "type": "text"}, {"name": "Date", "type": "date"}, {"name": "Time", "type": "time"}, {"name": "Branch", "type": "text"}, {"name": "Status", "options": ["Pending", "Confirmed", "Completed", "Cancelled"]}, {"name": "Notes", "type": "textarea"}]} />;}
