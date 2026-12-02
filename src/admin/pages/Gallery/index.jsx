import React from 'react';
import RecordPage from '../../components/RecordPage';
import './Gallery.css';
export default function Page(props){return <RecordPage {...props} name="Gallery" description="Upload and organize website photographs." fields={[{"name": "Name", "type": "text"}, {"name": "Category", "type": "text"}, {"name": "Image", "type": "image"}, {"name": "Sort order", "type": "number"}, {"name": "Status", "options": ["Draft", "Published"]}]} />;}
