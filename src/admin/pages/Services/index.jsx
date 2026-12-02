import React from 'react';
import RecordPage from '../../components/RecordPage';
import './Services.css';
export default function Page(props){return <RecordPage {...props} name="Services" description="Manage dealership services." fields={[{"name": "Name", "type": "text"}, {"name": "Description", "type": "textarea"}, {"name": "Tamil content", "type": "textarea"}, {"name": "Price", "type": "number"}, {"name": "Image", "type": "image"}, {"name": "Status", "options": ["Draft", "Published"]}]} />;}
