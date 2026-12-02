import React from 'react';
import RecordPage from '../../components/RecordPage';
import './Website.css';
export default function Page(props){return <RecordPage {...props} name="Website CMS" description="Manage public website sections and banners." fields={[{"name": "Name", "type": "text"}, {"name": "English content", "type": "textarea"}, {"name": "Tamil content", "type": "textarea"}, {"name": "Image", "type": "image"}, {"name": "Status", "options": ["Draft", "Published"]}]} />;}
