import React from 'react';
import RecordPage from '../../components/RecordPage';
import './Staff.css';
export default function Page(props){return <RecordPage {...props} name="Staff" description="Maintain staff profiles and proposed access roles." fields={[{"name": "Name", "type": "text"}, {"name": "Email", "type": "email"}, {"name": "Phone", "type": "text"}, {"name": "Role", "options": ["Admin", "Manager", "Editor", "Sales"]}, {"name": "Branch", "type": "text"}, {"name": "Status", "options": ["Active", "Inactive"]}]} />;}
