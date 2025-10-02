"use client";
import { useState, useMemo } from 'react';
import * as Marked from 'marked';
const marked = Marked.marked || Marked.default || Marked;


export default function Editor({ value, onChange }){
const [tab, setTab] = useState('write');
const html = useMemo(()=> marked.parse(value || ''), [value]);
return (
<div className="card p-3">
<div className="flex items-center gap-2 mb-2">
<button className={`linkbtn ${tab==='write'?'bg-gray-100':''}`} onClick={()=>setTab('write')}>Write</button>
<button className={`linkbtn ${tab==='preview'?'bg-gray-100':''}`} onClick={()=>setTab('preview')}>Preview</button>
</div>
{tab==='write' ? (
<textarea className="input min-h-[220px]" value={value} onChange={e=>onChange(e.target.value)} placeholder="Write in **Markdown**..." />
) : (
<div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: html }} />
)}
</div>
);
}