import React from 'react';
import RecordPage from '../../components/RecordPage';
import './Categories.css';
export default function Page(props){return <RecordPage {...props} name="Categories" description="Organize vehicle brands and categories." fields={[{"name": "Name", "type": "text"}, {"name": "Description", "type": "textarea"}, {"name": "Status", "options": ["Active", "Inactive"]}]} />;}
