import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import API from '../api';

export default function ResponsesList(){
  const { formId } = useParams();
  const [rows, setRows] = useState([]);
  useEffect(()=>{ if(formId) API.get(`/api/responses/${formId}`).then(r=>setRows(r.data)).catch(()=>{}); },[formId]);
  return (<div style={{padding:20}}>
    <h2>Responses</h2>
    <ul>
      {rows.map(r=>(
        <li key={r._id}><strong>{r._id}</strong> — {new Date(r.createdAt).toLocaleString()} — {r.deletedInAirtable? 'deleted':'active'} <pre style={{display:'inline'}}>{JSON.stringify(r.answers)}</pre></li>
      ))}
    </ul>
  </div>);
}
