import React, { useState } from 'react';
import API from '../api';

export default function FormBuilder(){
  const [json, setJson] = useState('');
  const create = async ()=> {
    try {
      const payload = JSON.parse(json);
      const res = await API.post('/api/forms', payload, { params: { userId: payload.ownerId } });
      alert('Form created: ' + res.data._id);
    } catch(e) { alert('Error: ' + e.message); }
  };
  return (<div style={{padding:20}}>
    <h2>Form Builder (quick)</h2>
    <p>Paste form JSON (see README) and click Create.</p>
    <textarea value={json} onChange={e=>setJson(e.target.value)} style={{width:600,height:300}} />
    <br/>
    <button onClick={create}>Create Form</button>
  </div>);
}
