import React from 'react';
import RecordPage from '../../components/RecordPage';
import './News.css';
export default function Page(props){return <RecordPage {...props} name="News & Offers" description="Prepare news articles and promotions." fields={[{"name": "Name", "type": "text"}, {"name": "Description", "type": "textarea"}, {"name": "Date", "type": "date"}, {"name": "End date", "type": "date"}, {"name": "Image", "type": "image"}, {"name": "Status", "options": ["Draft", "Published"]}]} />;}
