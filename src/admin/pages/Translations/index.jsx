import React from 'react';
import RecordPage from '../../components/RecordPage';
import './Translations.css';
export default function Page(props){return <RecordPage {...props} name="Translations" description="Maintain bilingual content records." fields={[{"name": "Name", "type": "text"}, {"name": "English content", "type": "textarea"}, {"name": "Tamil content", "type": "textarea"}]} />;}
