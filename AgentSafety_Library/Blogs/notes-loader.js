// file:// pages can load a sibling script without fetch or a local server.
(() => {
  'use strict';
  const filename = 'Blog_Notes.js';
  const marker = '// AgentSafety notes snapshot v1\n';
  const encode = obj => marker + 'window.AgentSafetyNotesData = JSON.parse(' +
    JSON.stringify(JSON.stringify(obj)).replace(/</g,'\\u003c').replace(/\u2028/g,'\\u2028').replace(/\u2029/g,'\\u2029') + ');\n';
  const entries = () => {
    const data = window.AgentSafetyNotesData;
    return data?.format === 'AgentSafety.blogs.1' && Array.isArray(data.articles) ? data.articles : [];
  };
  // Keep browser edits. Local deletions and archive tombstones take precedence.
  function readInto(id, state, validEntry, add) {
    const source = entries().find(a => a.article === id);
    if (!source) return;
    try {
      const cache = state.blocked ? {} : JSON.parse(state.raw || '{}');
      const removed = new Set([...(cache.removed || []), ...(source.removed || [])]);
      if(!Array.isArray(source.notes) || !source.notes.every(validEntry)) throw Error('Invalid notes');
      for (let k=state.notes.length-1;k>=0;--k) {
        if(removed.has(state.notes[k].id)) state.notes.splice(k,1);
      }
      for(const note of source.notes) if (!removed.has(note.id)) add({...note});
    } catch { state.partial = true; }
  }
  function badge() {
    const el=document.querySelector('[data-notes-badge]');
    if(!el)return;
    const keys=el.dataset.notesBadge.split(',');
    let total=0, n=0;
    for(const id of keys){
      let cache={};
      try{cache=JSON.parse(localStorage.getItem('pdr-notes:AgentSafety:blogs:'+id)||'{}')||{}}catch{}
      const saved=entries().find(a=>a.article===id)||{};
      const ids=new Set();
      for(const bucket of [saved.notes,cache.notes]) if(Array.isArray(bucket))for(const x of bucket)if(x?.id)ids.add(x.id);
      for(const bucket of [saved.removed,cache.removed])if(Array.isArray(bucket))for(const k of bucket)ids.delete(k);
      if(ids.size)n++;
      total+=ids.size;
    }
    const label=el.querySelector('[data-count]');
    if(label) label.textContent=total?' '+total:'';
    el.title=n+' 篇博客 · '+total+' 条笔记';
  }
  window.AgentSafetyNotes = {readInto,encode,filename,marker,badge};
  addEventListener('DOMContentLoaded',badge);
  addEventListener('pageshow',badge);
  addEventListener('focus',badge);
  addEventListener('storage',badge);
})();
