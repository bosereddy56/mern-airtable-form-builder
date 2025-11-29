import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import API from '../api';
import { shouldShowQuestion } from '../utils/conditional';

export default function FormViewer(){
  const { formId } = useParams();
  const [form, setForm] = useState(null);
  const [answers, setAnswers] = useState({});
  useEffect(()=>{ API.get(`/api/forms/${formId}`, { params: { userId: '' } }).then(r=>setForm(r.data)).catch(()=>{}); },[formId]);
  if(!form) return <div>Loading...</div>;

  const handleChange = (key, val)=> setAnswers(a=>({ ...a, [key]: val }));

  const visibleQuestions = form.questions.filter(q => shouldShowQuestion(q.conditionalRules, answers));

  const submit = async ()=>{
    await API.post(`/api/responses/${formId}/submit`, { answers });
    alert('Submitted');
  };

  return (<div style={{padding:20}}>
    <h2>{form.title || 'Form'}</h2>
    {visibleQuestions.map(q=>(
      <div key={q.questionKey} style={{marginBottom:12}}>
        <label>{q.label || q.questionKey}{q.required? ' *':''}</label>
        {q.type === 'short_text' && <input value={answers[q.questionKey]||''} onChange={e=>handleChange(q.questionKey,e.target.value)} />}
        {q.type === 'long_text' && <textarea value={answers[q.questionKey]||''} onChange={e=>handleChange(q.questionKey,e.target.value)} />}
        {q.type === 'single_select' && <select value={answers[q.questionKey]||''} onChange={e=>handleChange(q.questionKey,e.target.value)}><option value=''>--</option>{q.options.map(o=><option key={o} value={o}>{o}</option>)}</select>}
        {q.type === 'multi_select' && <input placeholder='comma separated values' value={(answers[q.questionKey]||[]).join(',')} onChange={e=>handleChange(q.questionKey, e.target.value.split(',').map(s=>s.trim()).filter(Boolean))} />}
      </div>
    ))}
    <button onClick={submit}>Submit</button>
  </div>);
}
