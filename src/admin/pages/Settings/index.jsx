import React from 'react';
import RecordPage from '../../components/RecordPage';
import './Settings.css';
export default function Page(props){return <RecordPage {...props} name="Settings" description="Configure dealership preferences and contact details." fields={[{"name": "Name", "type": "text"}, {"name": "Value", "type": "text"}, {"name": "Description", "type": "textarea"}]} />;}
